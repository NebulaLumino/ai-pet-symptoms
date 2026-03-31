"use client";

import { useState } from "react";

const ACCENT = "hsl(90, 70%, 50%)";

export default function PetSymptomsPage() {
  const [petType, setPetType] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [duration, setDuration] = useState("");
  const [recentChanges, setRecentChanges] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ petType, breed, age, symptoms, duration, recentChanges }),
      });
      const data = await res.json();
      setOutput(data.output || "No response generated.");
    } catch {
      setOutput("Error generating response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ color: ACCENT }}>
            Pet Health Symptom Checker
          </h1>
          <p className="text-gray-400">
            Describe your pet&apos;s symptoms and get an urgency assessment with care guidance.
          </p>
          <p className="text-yellow-400 text-sm mt-2 font-medium">
            ⚠️ This is not a substitute for professional veterinary advice.
          </p>
        </div>

        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
            Describe Your Pet&apos;s Symptoms
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Pet Type</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition"
                  placeholder="e.g., Dog, Cat, Rabbit..."
                  value={petType}
                  onChange={(e) => setPetType(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Breed</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition"
                  placeholder="e.g., German Shepherd..."
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Age</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition"
                  placeholder="e.g., 5 years, 3 months..."
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Symptoms</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition resize-none"
                rows={3}
                placeholder="e.g., Vomiting for 2 days, not eating, lethargic, bloating..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">How Long Have Symptoms Persisted?</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition"
                placeholder="e.g., 2 hours, 3 days, on and off for a week..."
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Any Recent Changes?</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition resize-none"
                rows={2}
                placeholder="e.g., New food, toxin exposure, travel, missed medications..."
                value={recentChanges}
                onChange={(e) => setRecentChanges(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-gray-900 transition hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: ACCENT }}
            >
              {loading ? "Analyzing Symptoms..." : "Check Symptoms"}
            </button>
          </form>
        </div>

        {output && (
          <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
              Symptom Analysis
            </h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
