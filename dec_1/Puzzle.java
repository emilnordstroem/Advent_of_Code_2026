import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class Puzzle {
    public static void main(String[] args) throws IOException {
        List<String> lines = readFile();

        HashMap<Integer, Integer> numbers = getCountedNumbers(lines);

        // part 1
        numbers = getTopMostCommonIds(numbers, 3);
        int solution = multiplyNumbers(new ArrayList<>(numbers.keySet()));
        System.out.println(solution);

        // part 2
        numbers = getTopLeastCommonIds(numbers, 3);
        solution = multiplyNumbers(new ArrayList<>(numbers.keySet()));
        System.out.println(solution);
        
    }

    private static List<String> readFile() throws IOException {
        Path inputPath = Path.of("input.txt");
        if (!Files.exists(inputPath)) {
            inputPath = Path.of("dec_1", "input.txt");
        }
        return Files.readAllLines(inputPath);
    }

    private static HashMap<Integer, Integer> getCountedNumbers(List<String> lines) {
        HashMap<Integer, Integer> numbers = new HashMap<>();
        for (String string : lines) {
            int number = Integer.parseInt(string);
            if (numbers.containsKey(number)) {
                numbers.merge(number, 1, Integer::sum);
                continue;
            } 
            numbers.put(number, 1);
        }
        return numbers;
    }

    // // part 1
    private static HashMap<Integer, Integer> getTopMostCommonIds (HashMap<Integer, Integer> numbers, int top) {
        return numbers.entrySet().stream()
            .sorted(Map.Entry.<Integer, Integer>comparingByValue().reversed())
            .limit(top)
            .collect(LinkedHashMap::new,
                     (map, entry) -> map.put(entry.getKey(), entry.getValue()),
                     LinkedHashMap::putAll);
    }

    // part 2
    private static HashMap<Integer, Integer> getTopLeastCommonIds (HashMap<Integer, Integer> numbers, int top) {
        return numbers.entrySet().stream()
            .sorted(Map.Entry.<Integer, Integer>comparingByValue())
            .limit(top)
            .collect(LinkedHashMap::new,
                     (map, entry) -> map.put(entry.getKey(), entry.getValue()),
                     LinkedHashMap::putAll);
    }

    private static int multiplyNumbers (List<Integer> numbers) {
        int result = 0;
        if (!numbers.isEmpty()) {
            for (Integer number : numbers) {
                if (result == 0) {
                    result = number;
                    continue;
                }
                result *= number;
            }   
        }
        return result;
    }
}
