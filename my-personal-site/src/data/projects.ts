export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  date: string;
  link?: string;
  technologies: string[];
  summary: string;
  bullets: string[];
};

export const technologiesWithLogos = new Set([
  "Python", "PyTorch", "React", "CSharp", "MySQL", "Docker", "Java", "RISC-V ISA", "SystemVerilog"
]);

export const getLogoFilename = (tech: string) => {
  if (tech === "C#") return "CSharp";
  if (tech === "RISC-V ISA") return "RISC-V";
  return tech;
};

export const projects: Project[] = [
  {
    slug: "music-generation-rnn-lstm-transformer",
    title: "Music Generation with RNN, LSTM & Transformer",
    technologies: ["Python", "PyTorch", "RNN", "LSTM", "Transformer", "NLP"],
    date: "Apr. 2026",
    link: "https://github.com/LalCelik/Music_Generation_NLP",
    summary:
      "Compared RNN, LSTM, and Transformer architectures for symbolic folk music generation, building the full preprocessing pipeline and evaluating outputs with perplexity, musical similarity, and listening tests.",
    bullets: [
      "Implemented and compared RNN, LSTM, and Transformer architectures for symbolic music generation using a dataset of 3,840 ABC-notation folk tunes (around 1.2M characters).",
      "Built the full preprocessing pipeline including tokenizing ABC notation, constructing a 94-character vocabulary, and generating around 1.2M sliding-window training sequences, and trained the LSTM model, which achieved the best test perplexity of 1.83 versus 2.57 (RNN) and 2.31 (Transformer).",
      "Evaluated models with perplexity, pitch distribution similarity, step/duration statistics, and a qualitative listening test to assess musical coherence and key consistency."
    ]
  },
  {
    slug: "handwritten-math-expression-recognition",
    title: "Handwritten Mathematical Expression Recognition",
    technologies: ["Python", "PyTorch", "CNN", "BLSTM", "Transformer", "CROHME"],
    date: "Jan. 2025",
    summary:
      "Built a system that converts handwritten math expressions into LaTeX, comparing CNN, BLSTM-CTC, and Transformer encoder-decoder approaches on the CROHME 2023 dataset.",
    bullets: [
      "Collaborated to develop a system that converts handwritten mathematical expressions into LaTeX, comparing CNN-based symbol classification, BLSTM-CTC sequence modeling, and a Transformer encoder-decoder.",
      "Designed the preprocessing and tokenization pipeline, evaluated models on the CROHME 2023 dataset, and demonstrated that the Transformer model achieved the highest BLEU and exact match performance."
    ]
  },
  {
    slug: "processor-design",
    title: "Processor Design",
    technologies: ["RISC-V ISA", "SystemVerilog"],
    date: "Jun. 2023",
    summary:
      "Designed and built a RISC-V processor from logic gates, implementing the ALU, registers, control unit, and instruction memory, and validated it on an FPGA.",
    bullets: [
      "Designed and built a processor using logic gates and basic components, supporting RISC-V instructions via a single and multi-cycle approach. Implemented key components including the ALU, registers, control unit, and instruction memory, ensuring the processor accurately executed RISC-V instructions.",
      "Wrote a set of RISC-V ISA instructions and demonstrated the accuracy of the processor implementation by synthesizing into the FPGA of a TU PYNQ-Z2 and running the assembly code instructions."
    ]
  },
  {
    slug: "social-hosting-app",
    title: "Social Hosting App",
    technologies: ["React", "CSharp", "Google Maps API", "Mapbox"],
    subtitle: "Hackathon Project",
    date: "Jan. 2025",
    summary:
      "A hackathon full-stack web app for creating profiles and coordinating stays with friends, featuring interactive maps built with Google Maps API and Mapbox.",
    bullets: [
      "Collaborated at a hackathon to build a full-stack web app where users can create profiles, share hosting availability, and coordinate stays with friends.",
      "Integrated Google Maps API and Mapbox for interactive maps with custom markers, geolocation, and availability visualization.",
      "The project was later selected by the organizing Northeastern University club to be featured in their promotional materials."
    ]
  },
  {
    slug: "concert-database",
    title: "Concert Database",
    technologies: ["Python", "MySQL", "DataGrip", "Docker"],
    date: "Jan. 2024",
    summary:
      "A database-driven platform for exploring concerts, artists, and venues, with REST API endpoints for querying and managing concert data.",
    bullets: [
      "Conceptualized and built a database-driven platform where users can explore concerts, artists, and venues.",
      "Implemented REST API endpoints in Python for querying and managing concert data, and developed a prototype UI."
    ]
  },
  {
    slug: "battleship",
    title: "Battleship",
    technologies: ["Java", "IntelliJ"],
    date: "Jun. 2023",
    summary:
      "A Java-based Battleship game with heuristic and rule-based AI opponents, supporting multiplayer gameplay over JSON-based server communication.",
    bullets: [
      "Developed a Java-based Battleship game featuring heuristic and rule-based AI opponents with adjustable difficulty.",
      "Integrated server communication using JSON to enable multiplayer gameplay against AI of varying levels."
    ]
  }
];
