import { useMemo, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

type Player = {
  key: "red" | "green" | "yellow" | "blue";
  name: string;
  tokenColor: string;
  indicatorColor: string;
};

const PLAYERS: Player[] = [
  {
    key: "red",
    name: "Red AI",
    tokenColor: "#f6424f",
    indicatorColor: "#a80d18",
  },
  {
    key: "green",
    name: "Green AI",
    tokenColor: "#43c35b",
    indicatorColor: "#0e7f2f",
  },
  {
    key: "yellow",
    name: "Yellow AI",
    tokenColor: "#ffcf3e",
    indicatorColor: "#b68d00",
  },
  {
    key: "blue",
    name: "Blue AI",
    tokenColor: "#4f79ff",
    indicatorColor: "#1e44bf",
  },
];

const GRID_SIZE = 11;
const tokenMap: Record<number, Player["key"][]> = {
  12: ["red"],
  14: ["green"],
  62: ["yellow"],
  64: ["blue"],
};

export default function App() {
  const [selectedMode, setSelectedMode] = useState<"easy" | "medium" | "hard">(
    "medium",
  );
  const [diceValue, setDiceValue] = useState(1);
  const { width, height } = useWindowDimensions();

  const boardSize = useMemo(() => {
    const usableWidth = width - 24;
    const usableHeight = height - 330;
    return Math.max(260, Math.min(usableWidth, usableHeight));
  }, [height, width]);

  const rollDice = () => {
    setDiceValue(Math.floor(Math.random() * 6) + 1);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <View style={styles.topPlayersRow}>
          {PLAYERS.map((player) => (
            <View key={player.key} style={styles.playerBadge}>
              <View
                style={[
                  styles.playerDot,
                  { backgroundColor: player.indicatorColor },
                ]}
              />
              <Text style={styles.playerBadgeText}>{player.name}</Text>
            </View>
          ))}
        </View>

        <View style={styles.vsAiPanel}>
          <Text style={styles.vsTitle}>VS AI</Text>
          <View style={styles.modeRow}>
            {(["easy", "medium", "hard"] as const).map((mode) => {
              const isSelected = selectedMode === mode;
              return (
                <Pressable
                  key={mode}
                  onPress={() => setSelectedMode(mode)}
                  style={[
                    styles.modeCard,
                    isSelected && styles.modeCardSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.modeTitle,
                      isSelected && styles.modeTitleSelected,
                    ]}
                  >
                    {mode.toUpperCase()}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View
          style={[styles.boardWrapper, { width: boardSize, height: boardSize }]}
        >
          <View style={styles.boardGrid}>
            {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
              const tokens = tokenMap[index] ?? [];
              return (
                <View key={index} style={styles.cell}>
                  {tokens.map((token) => {
                    const player = PLAYERS.find((p) => p.key === token);
                    if (!player) {
                      return null;
                    }

                    return (
                      <View
                        key={token}
                        style={[
                          styles.token,
                          {
                            backgroundColor: player.tokenColor,
                            borderColor: player.indicatorColor,
                          },
                        ]}
                      />
                    );
                  })}
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.bottomPanel}>
          <View style={styles.turnInfoCard}>
            <Text style={styles.turnText}>Turn: YOU</Text>
            <Text style={styles.turnSubText}>
              Difficulty: {selectedMode.toUpperCase()}
            </Text>
          </View>

          <Pressable onPress={rollDice} style={styles.diceButton}>
            <Text style={styles.diceLabel}>ROLL</Text>
            <Text style={styles.diceNumber}>{diceValue}</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0b1433",
  },
  screen: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 12,
    paddingBottom: 14,
    gap: 12,
  },
  topPlayersRow: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    paddingTop: 6,
  },
  playerBadge: {
    minWidth: 96,
    borderRadius: 999,
    backgroundColor: "#1a275a",
    paddingVertical: 7,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  playerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  playerBadgeText: {
    color: "#f2f6ff",
    fontSize: 12,
    fontWeight: "700",
  },
  vsAiPanel: {
    width: "100%",
    backgroundColor: "#15245a",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    gap: 10,
  },
  vsTitle: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  modeRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  modeCard: {
    minWidth: 88,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: "#24367c",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  modeCardSelected: {
    backgroundColor: "#f7b21b",
    borderColor: "#ffe08a",
  },
  modeTitle: {
    color: "#d8e2ff",
    fontWeight: "700",
    fontSize: 13,
  },
  modeTitleSelected: {
    color: "#2f2304",
  },
  boardWrapper: {
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: "#334d9b",
  },
  boardGrid: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#2b4ca3",
  },
  cell: {
    width: `${100 / GRID_SIZE}%`,
    height: `${100 / GRID_SIZE}%`,
    borderWidth: 0.4,
    borderColor: "#4064bf",
    justifyContent: "center",
    alignItems: "center",
  },
  token: {
    width: "65%",
    height: "65%",
    maxWidth: 20,
    maxHeight: 20,
    minWidth: 12,
    minHeight: 12,
    borderRadius: 999,
    borderWidth: 2,
  },
  bottomPanel: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  turnInfoCard: {
    flex: 1,
    backgroundColor: "#18295f",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 2,
  },
  turnText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "800",
  },
  turnSubText: {
    color: "#c6d6ff",
    fontSize: 12,
    fontWeight: "600",
  },
  diceButton: {
    width: 86,
    height: 86,
    borderRadius: 16,
    backgroundColor: "#f7b21b",
    borderWidth: 3,
    borderColor: "#ffdd84",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  diceLabel: {
    color: "#4d3600",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  diceNumber: {
    color: "#2f2100",
    fontSize: 30,
    lineHeight: 34,
    fontWeight: "900",
  },
});
