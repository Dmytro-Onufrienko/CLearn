import type { Dictionary } from "./dictionary";

export const en = {
  meta: {
    description: "C for embedded and defense tech: from zero to middle level.",
  },
  home: {
    tagline: "C for embedded and defense tech: from zero to middle level.",
  },
  language: {
    label: "Language",
    uk: "Українська",
    en: "English",
  },
  shell: {
    skipToContent: "Skip to content",
    course: "Course",
    coursePlaceholder: "The course outline will appear here: levels, modules and topics.",
  },
  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  lesson: {
    run: "Run",
    running: "Running…",
    loading: "Loading the compiler…",
    input: "Input",
    expectedOutput: "Expected output",
    actualOutput: "Your output",
    noOutput: "The program printed nothing",
    errorOutput: "Error stream (stderr)",
    matches: "Matches the expected output",
    differs: "Differs from the expected output",
    compileError: "Compile error",
    exitCode: "Exit code",
    loadFailed: "Could not load the compiler",
    runFailed: "Could not run the program",
    faults: {
      undefinedBehavior: "Undefined behavior",
      crash: "Crash",
      stackOverflow: "Stack overflow",
      memoryLimit: "Too much memory",
      timeLimit: "The program ran too long (an endless loop?)",
      outputLimit: "Too much output",
    },
    fragment: "Fragment: shows part of a program and is not run on its own",
    emulatorLater: "Running in the emulator comes with the microcontroller levels",
    realHardware: "Different on a real chip",
    unclearTitle: "If something is unclear",
    unclearText: "This lesson builds on:",
    standard: "Requires {std} or later",
  },
  notFound: {
    title: "Page not found",
    back: "Go to home",
  },
} satisfies Dictionary;
