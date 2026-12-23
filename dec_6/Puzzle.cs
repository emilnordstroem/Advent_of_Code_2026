using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;

public class Puzzle
{
    public static void Main(string[] args)
    {
        List<Light> lights = CreateLights(ReadFile());
        
        // Part 1
        // Light? solution = CenterLight(lights);
        // Console.WriteLine(solution?.Id);

        //Part 2
        
    }

    private static List<string> ReadFile()
    {
        string inputPath = Path.GetFullPath("input.txt");
        if (File.Exists(inputPath))
        {
            return new List<string>(File.ReadAllLines(inputPath));
        }

        inputPath = Path.GetFullPath(Path.Combine("dec_6", "input.txt"));
        if (File.Exists(inputPath))
        {
            return new List<string>(File.ReadAllLines(inputPath));
        }

        inputPath = Path.Combine(AppContext.BaseDirectory, "input.txt");
        return new List<string>(File.ReadAllLines(inputPath));
    }

    private static List<Light> CreateLights(List<string> input)
    {
        var lightsById = new Dictionary<int, Light>();

        foreach (string line in input)
        {
            if (string.IsNullOrWhiteSpace(line))
            {
                continue;
            }

            string[] parts = line.Split('-', 2);
            int id = Int32.Parse(parts[0].Trim());
            if (!lightsById.ContainsKey(id))
            {
                lightsById.Add(id, new Light(id, new List<Light>()));
            }

            Light light = lightsById[id];

            if (parts.Length < 2 || string.IsNullOrWhiteSpace(parts[1]))
            {
                continue;
            }

            var connectionIds = parts[1].Split(',').Select(int.Parse).ToList();
            foreach (var connectionId in connectionIds)
            {
                if (!lightsById.ContainsKey(connectionId))
                {
                    lightsById.Add(connectionId, new Light(connectionId, new List<Light>()));
                }

                Light connection = lightsById[connectionId];

                if (!light.Connections.Contains(connection))
                {
                    light.Connections.Add(connection);
                }

                if (!connection.Connections.Contains(light))
                {
                    connection.Connections.Add(light);
                }
            }
        }

        return new List<Light>(lightsById.Values);
    }

    private class Light
    {
        public Light(int id, List<Light> connections)
        {  
            Id = id;
            Connections = connections;
        }

        public int Id { get; }
        public List<Light> Connections { get; }

    }

    private static Light? CenterLight(List<Light> lights)
    {
        if (lights.Count == 0)
        {
            return null;
        }

        while (lights.Count > 1)
        {
            List<Light> outerRing = lights
                .Where(light => light.Connections.Count(lights.Contains) < 4)
                .ToList();

            if (outerRing.Count == 0)
            {
                break;
            }

            lights = RemoveOuterRingOfLights(lights, outerRing);
        }

        return lights.FirstOrDefault();
    }

    private static List<Light> RemoveOuterRingOfLights(List<Light> lights, List<Light> outerRing)
    {
        foreach (Light light in outerRing)
        {
            RemoveConnectionsTo(lights, light);
        }

        return lights.Except(outerRing).ToList();
    }

    private static void RemoveConnectionsTo(List<Light> lights, Light light)
    {
        foreach (Light other in lights)
        {
            if (other.Connections.Contains(light))
            {
                other.Connections.Remove(light);
            }
        }
    }

}
