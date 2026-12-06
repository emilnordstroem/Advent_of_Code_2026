package dec_2;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Puzzle {
    public static void main(String[] args) throws IOException {
        char[] waypoints = readFile();
        Color baseColor = Colors.red;

        //part 2
        waypoints = rearrangeForLongestDistance(waypoints, baseColor);

        // part 1
        int solution = totalDistanceTravelled(waypoints, baseColor);
        System.out.println(solution);
    }

    private static char[] readFile() throws IOException {
        Path inputPath = Path.of("input.txt");
        if (!Files.exists(inputPath)) {
            inputPath = Path.of("dec_2", "input.txt");
        }
        return String.join("", Files.readAllLines(inputPath)).toCharArray();
    }

    private static int totalDistanceTravelled(
        char[] waypoints,
        Color baseColor) {
        int distanceTravelled = 0;
        Color currentColor = baseColor;
        for (char waypoint : waypoints) {
            distanceTravelled += getDistanceToNextWaypoint(currentColor, waypoint);
            currentColor = getCurrentColor(waypoint);
        }
        return distanceTravelled;
    }

    private static Color getCurrentColor(char color) {
        switch (color) {
            case 'r':
                return Colors.red;
            case 'o':
                return Colors.orange;
            case 'y':
                return Colors.yellow;
            case 'g':
                return Colors.green;
            case 'b':
                return Colors.blue;
            case 'v':
                return Colors.violet;
            default:
                throw new IllegalArgumentException("Unknown waypoint color: " + color);
        }
    }

    private static int getDistanceToNextWaypoint(Color fromColor, char toColor) {
        switch (toColor) {
            case 'r':
                return fromColor.distanceToRed;
            case 'o':
                return fromColor.distanceToOrange;
            case 'y':
                return fromColor.distanceToYellow;
            case 'g':
                return fromColor.distanceToGreen;
            case 'b':
                return fromColor.distanceToBlue;
            case 'v':
                return fromColor.distanceToViolet;
            default:
                throw new IllegalArgumentException("Unknown waypoint color: " + toColor);
        }
    }

    private static char[] rearrangeForLongestDistance(char[] waypoints, Color baseColor) {
        Color robotSitsAtColor = baseColor;
        for (int currentIndex = 0; currentIndex < waypoints.length; currentIndex++) {
            int highestDistanceIndex = currentIndex;
            char highestDistanceColor = waypoints[highestDistanceIndex];
            for (int candidate = currentIndex + 1; candidate < waypoints.length; candidate++) {
                char candidateColor = waypoints[candidate];
                if (getDistanceToNextWaypoint(robotSitsAtColor, candidateColor) > getDistanceToNextWaypoint(robotSitsAtColor, highestDistanceColor)) {
                    highestDistanceIndex = candidate;
                    highestDistanceColor = candidateColor;
                }
            }
            char temp = waypoints[currentIndex];
            waypoints[currentIndex] = waypoints[highestDistanceIndex];
            waypoints[highestDistanceIndex] = temp;

            robotSitsAtColor = getCurrentColor(waypoints[currentIndex]);
        }
        return waypoints;
    }

    private static class Colors {
        private static Color red = new Color(6, 1, 2, 3, 4, 5);
        private static Color orange = new Color(5, 6, 1, 2, 3, 4);
        private static Color yellow = new Color(4, 5, 6, 1, 2, 3);
        private static Color green = new Color(3, 4, 5, 6, 1, 2);
        private static Color blue = new Color(2, 3, 4, 5, 6, 1);
        private static Color violet = new Color(1, 2, 3, 4, 5, 6);
    }

    private static class Color {
        private int distanceToRed;
        private int distanceToOrange;
        private int distanceToYellow;
        private int distanceToGreen;
        private int distanceToBlue;
        private int distanceToViolet;

        public Color (
            int distanceToRed, 
            int distanceToOrange,
            int distanceToYellow,
            int distanceToGreen,
            int distanceToBlue,
            int distanceToViolet) {
                this.distanceToRed = distanceToRed;
                this.distanceToOrange = distanceToOrange;
                this.distanceToYellow = distanceToYellow;
                this.distanceToGreen = distanceToGreen;
                this.distanceToBlue = distanceToBlue;
                this.distanceToViolet = distanceToViolet;
        }


    }

}