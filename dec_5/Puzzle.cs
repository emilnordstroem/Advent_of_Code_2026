using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;

public class Puzzle
{
    public static void Main(string[] args)
    {
        string[] input = ReadFile().Split(
            new[] { '[', ']' },
            StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries
        );

        int solution = EveryNumberReachableByAnyNumberOfButtonPresses(0, input);
        
        Console.WriteLine(solution);
    }

    private static string ReadFile()
    {
        string inputPath = Path.GetFullPath("input.txt");
        if (File.Exists(inputPath))
        {
            return File.ReadAllText(inputPath);
        }

        inputPath = Path.GetFullPath(Path.Combine("dec_5", "input.txt"));
        if (File.Exists(inputPath))
        {
            return File.ReadAllText(inputPath);
        }

        inputPath = Path.Combine(AppContext.BaseDirectory, "input.txt");
        return File.ReadAllText(inputPath);
    }

    private static int EveryNumberReachableByAnyNumberOfButtonPresses
    (
        int displayValue,
        string[] input
    )
    {
        var reachable = new HashSet<int> { displayValue };

        while (true)
        {
            int previousCount = reachable.Count;

            foreach (int currentValue in reachable.ToArray())
            {
                foreach (string button in input)
                {
                    reachable.Add(Calculator(new[] { button }, currentValue));
                }
            }

            if (reachable.Count == previousCount)
            {
                break;
            }
        }

        return reachable.Sum();
    }

    private static int Calculator(string[] combination, int displayValue)
    {
        var currentDisplayValue = displayValue;

        foreach (string button in combination)
        {
            string trimmed = button.Trim();

            if (trimmed.Length == 1 && char.IsDigit(trimmed[0]))
            {
                displayValue = AppendA(displayValue, trimmed);
            }
            else if (trimmed.StartsWith("*"))
            {
                displayValue = MultiplyByA(displayValue, trimmed.Substring(1));
            }
            else if (trimmed.StartsWith("/"))
            {
                displayValue = DivideByA(displayValue, trimmed.Substring(1));
            }
            else if (trimmed.Contains("->"))
            {
                string[] parts = trimmed.Split(new[] { "->" }, StringSplitOptions.None);
                displayValue = ReplaceAllInstancesOfAWithB(
                    displayValue,
                    parts[0].Trim(),
                    parts[1].Trim()
                );
            }
            else if (trimmed == "oct")
            {
                displayValue = Octal(displayValue);
            }
            else if (trimmed == "bksp")
            {
                displayValue = RemovedRightmostDigit(displayValue);
            }
        }

        return displayValue > 9999 || displayValue < -9999 ? currentDisplayValue : displayValue;
    }

    private static int AppendA(int displayValue, string A)
    {
        if (displayValue == 0)
        {
            return Int32.Parse(A);
        }
        return Int32.Parse(displayValue.ToString() + A);
    }

    private static int MultiplyByA(int displayValue, string A)
    {
        return displayValue * Int32.Parse(A);
    }

    private static int DivideByA(int displayValue, string A)
    {
        if (displayValue == 0)
        {
            return 0;
        }
        return displayValue / Convert.ToInt32(A);
    }

    private static int ReplaceAllInstancesOfAWithB(int displayValue, string A, string B)
    {
        string replaced = displayValue.ToString().Replace(A, B);
        return replaced.Length == 0 ? 0 : Int32.Parse(replaced);
    }

    private static int Octal(int displayValue)
    {
        if (displayValue == 0)
        {
            return 0;
        }

        bool negative = displayValue < 0;
        int n = Math.Abs(displayValue);
        int result = 0;
        int place = 1;

        while (n > 0)
        {
            result += (n % 8) * place;
            place *= 10;
            n /= 8;
        }

        return negative ? -result : result;
    }

    private static int RemovedRightmostDigit(int displayValue)
    {
        string displayValueString = displayValue.ToString();
        if (displayValueString.Length <= 1)
        {
            return 0;
        }

        displayValueString = displayValueString.Substring(0, displayValueString.Length - 1);
        return displayValueString.Length == 0 ? 0 : Int32.Parse(displayValueString);
    }

}