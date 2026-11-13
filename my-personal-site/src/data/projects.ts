export type ProjectDetailSection = {
  heading: string;
  body: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectAudio = {
  src: string;
  label: string;
};

export type ProjectVideo = {
  src: string;
  caption?: string;
};

export type ProjectPaper = {
  href: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  date: string;
  link?: string;
  technologies: string[];
  summary: string;
  bullets: string[];
  details?: ProjectDetailSection[];
  heroImage?: string;
  media?: {
    images?: ProjectImage[];
    audio?: ProjectAudio[];
    video?: ProjectVideo;
  };
  paper?: ProjectPaper;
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
    slug: "handwritten-math-expression-recognition",
    title: "Handwritten Mathematical Expression Recognition",
    technologies: ["Python", "PyTorch", "CNN", "BLSTM", "Transformer", "CROHME"],
    date: "Jan. 2025",
    link: "https://github.com/gcooper407/translating-handwritten-equations",
    summary:
      "Built a system that converts handwritten math expressions into LaTeX, comparing CNN, BLSTM-CTC, and Transformer encoder-decoder approaches on 12K+ equations from CROHME 2023.",
    bullets: [
      "Built a CNN-based visual symbol classifier for handwritten mathematical expressions, trained on 12K+ equations, and designed the image preprocessing and tokenization pipeline for image-to-LaTeX generation.",
      "Evaluated CNN, BLSTM-CTC, and Transformer architectures for converting handwritten images into structured LaTeX output, contributing to a pipeline that achieved a 38.47 BLEU score and 38.78% exact match rate.",
      "Found that the CNN baseline (0.049 BLEU, 3.46% accuracy) and a BLSTM-CTC sequence model (BLEU near 0) both failed to reconstruct full expressions, showing why an attention-based, alignment-free approach was needed."
    ],
    details: [
      {
        heading: "Team",
        body: "Collaborated with two Northeastern classmates, Griffin Cooper and Kaito Minami, as a comparative study for an AAAI-formatted research paper: a CNN symbol classifier, a BLSTM-CTC sequence model, and a from-scratch Transformer encoder-decoder, each evaluated on the same CROHME 2023 splits."
      },
      {
        heading: "CNN Baseline",
        body: "Segmented equations into individual symbols with OpenCV connected components, ordered them left to right, and classified each 64x64 crop with a small CNN (two conv+pool blocks into a 256-unit fully connected layer). It classified isolated symbols reasonably well but had no way to represent relationships like exponents or fractions once the expression was cut apart, landing at a 0.049 BLEU score and 3.46% accuracy on full expressions."
      },
      {
        heading: "BLSTM + CTC",
        body: "Fed a DenseNet-121 feature map through 2D positional encoding into a bidirectional LSTM trained with CTC loss, first exploring an online, stroke-based tree decoder before settling on this simpler offline sequence formulation. CTC loss converged cleanly, but BLEU never rose above 0: the output looked like LaTeX syntactically without being mathematically meaningful, showing that alignment-free training alone was not enough without more explicit structural modeling."
      },
      {
        heading: "Transformer Architecture",
        body: "Paired a pretrained DenseNet-121 backbone with 2D positional encoding to turn the image into a spatial token sequence, then decoded LaTeX autoregressively with a from-scratch Transformer decoder (d_model=256, 8 heads, 3 layers) using masked self-attention and cross-attention to the image features, trained with Adam, a ReduceLROnPlateau scheduler, and early stopping."
      },
      {
        heading: "Results & Error Analysis",
        body: "Reached 38.47 BLEU and a 38.78% exact match rate on the CROHME 2023 test set (34.38 BLEU / 37.50% on validation), a large step up from the CNN and BLSTM baselines. Remaining errors mostly came from cluttered handwriting, rare symbols, and nested-superscript ambiguity, plus 'false negatives' where the prediction was mathematically identical to the target but used different LaTeX formatting (e.g., \\sqrt2 vs. \\sqrt{2})."
      }
    ],
    heroImage: "/handwritten-math/hero.png",
    media: {
      images: [
        {
          src: "/handwritten-math/dataset_samples.png",
          alt: "Four CROHME 2023 test samples showing a handwritten equation next to its ground-truth LaTeX",
          caption: "Example CROHME 2023 test cases: handwritten input paired with its ground-truth LaTeX."
        },
        {
          src: "/handwritten-math/cnn_loss_curves.png",
          alt: "Training and validation loss curves for the CNN symbol classifier over 20 epochs",
          caption: "CNN symbol classifier training/validation loss over 20 epochs, converging near 0 as the model memorized the training symbols."
        },
        {
          src: "/handwritten-math/model_comparison.png",
          alt: "Bar chart comparing average BLEU on the CROHME 2023 test set for CNN, BLSTM+CTC, and Transformer",
          caption: "The Transformer was the only model that reconstructed full expressions: 38.47 BLEU vs. 4.92 (CNN) and 0.0 (BLSTM + CTC)."
        }
      ]
    },
    paper: {
      href: "/HMER_Research_Project.pdf",
      label: "Read the full paper (PDF)"
    }
  },
  {
    slug: "vision-guided-pen-retrieval-arm",
    title: "Vision-Guided Pen Retrieval Arm",
    technologies: ["Python", "ROS2", "OpenCV", "Intel RealSense", "Interbotix PX100"],
    date: "Sep. 2026",
    link: "https://github.com/LalCelik/PenChallenge",
    heroImage: "/robot1.png",
    summary:
      "Built a perception-to-action pipeline that uses an Intel RealSense camera and hand-eye calibration to let a 4-DOF Interbotix arm locate and grasp a pen on its own.",
    bullets: [
      "Built a perception pipeline using an Intel RealSense depth camera to detect and localize an object in 3D via color segmentation and depth deprojection.",
      "Implemented hand-eye calibration to map camera coordinates into the robot's frame, enabling a 4-DOF Interbotix arm to autonomously locate and grasp the object."
    ],
    details: [
      {
        heading: "Perception",
        body: "Aligned the RealSense depth and color streams (640x480) with pyrealsense2, then used OpenCV color segmentation and contour/ellipse fitting to find the pen in the RGB frame. The pen's pixel location was deprojected using the aligned depth frame to recover its 3D position in the camera's coordinate frame."
      },
      {
        heading: "Hand-Eye Calibration",
        body: "Solved for the rigid transform between the camera and the Interbotix PX100's base frame by moving the arm's end-effector to four known poses and recording the corresponding camera-observed coordinates. Mean-centered both point sets and fit a rotation matrix with SciPy's Rotation.align_vectors (an SVD-based least-squares fit), then recovered the translation from the centroids."
      },
      {
        heading: "Grasping",
        body: "Applied the calibrated rotation and translation to a newly detected pen location to convert it into the robot's frame, commanded the 4-DOF arm to that pose, and closed the gripper to grasp it, closing the loop from raw camera pixels to a physical pick."
      }
    ],
    media: {
      video: {
        src: "/pen-arm-demo.mp4",
        caption: "The calibrated pipeline running end to end: the arm locates the pen with the camera and hand-eye calibration, then moves in and grasps it."
      }
    }
  },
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
    ],
    details: [
      {
        heading: "My Role",
        body: "Worked on this with two teammates: I built the LSTM model, wrote its training and recurrence logic, tuned hyperparameters, and rendered generated ABC sequences to audio with FluidSynth and music21 for the listening tests, while teammates led the data pipeline and the Transformer decoder respectively."
      },
      {
        heading: "Data & Tokenization",
        body: "Built a custom PyTorch Dataset that tokenizes ABC notation into a 94-character vocabulary and slices the corpus into roughly 1.2M sliding-window training sequences, giving all three architectures the same character-level language-modeling setup."
      },
      {
        heading: "Evaluation",
        body: "Compared the three models on test perplexity (LSTM 1.83, Transformer 2.31, RNN 2.57), pitch-distribution similarity against the training data, step/duration statistics, and a blind listening test among the team to judge musical coherence."
      }
    ],
    heroImage: "/music-nlp/piano_rolls.png",
    media: {
      images: [
        {
          src: "/music-nlp/piano_rolls.png",
          alt: "Piano-roll comparison of the training data against RNN, LSTM, and Transformer generations",
          caption: "The first 8 bars of a real training tune next to what each model generated, plotted as piano rolls."
        },
        {
          src: "/music-nlp/test_perplexity.png",
          alt: "Bar chart of test perplexity for RNN, LSTM, and Transformer",
          caption: "Test perplexity by model. Lower is better; LSTM came out on top at 1.83."
        },
        {
          src: "/music-nlp/validation_loss.png",
          alt: "Line chart of validation loss by epoch for RNN, LSTM, and Transformer",
          caption: "Validation cross-entropy loss over training. The LSTM converged fastest and lowest."
        }
      ],
      audio: [
        { src: "/music-nlp/training_example.m4a", label: "Training data (real tune)" },
        { src: "/music-nlp/rnn_sample.m4a", label: "RNN generation" },
        { src: "/music-nlp/lstm_sample.m4a", label: "LSTM generation" },
        { src: "/music-nlp/transformer_sample_2.m4a", label: "Transformer generation" }
      ]
    }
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
    ],
    details: [
      {
        heading: "Datapath & Control",
        body: "Built the processor's datapath from logic gates and basic components in SystemVerilog, including the ALU, register file, control unit, and instruction memory, supporting RISC-V instructions through both single-cycle and multi-cycle control schemes."
      },
      {
        heading: "Verification",
        body: "Wrote a set of RISC-V ISA assembly programs to exercise each instruction path and verify correctness in simulation before moving to hardware."
      },
      {
        heading: "Hardware Deployment",
        body: "Synthesized the design onto the FPGA of a TUL PYNQ-Z2 board and ran the assembly programs on real hardware, confirming the processor executed RISC-V instructions accurately outside of simulation."
      }
    ],
    heroImage: "/fpga.png"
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
    ],
    details: [
      {
        heading: "Approach",
        body: "Built a full-stack app in a single hackathon sprint: a React front end for creating a host profile and browsing availability, backed by a C# API for managing users, listings, and stay coordination between friends."
      },
      {
        heading: "Maps & Geolocation",
        body: "Combined the Google Maps API and Mapbox to render an interactive map with custom markers for each host, geolocation to center the map on the user, and a visualization layer showing which listings were currently available."
      }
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
    ],
    details: [
      {
        heading: "Schema & Data Modeling",
        body: "Designed a MySQL schema relating concerts, artists, and venues, using DataGrip to model and iterate on the relationships before building the API on top of it."
      },
      {
        heading: "API & Deployment",
        body: "Built REST endpoints in Python for querying and managing concert data, containerized the database and API with Docker, and wired up a prototype UI to browse and search the catalog."
      }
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
    ],
    details: [
      {
        heading: "AI Opponents",
        body: "Implemented both rule-based and heuristic AI opponents in Java, with adjustable difficulty levels that change how aggressively the AI hunts for ships after landing a hit."
      },
      {
        heading: "Multiplayer",
        body: "Built a JSON-based client-server protocol so two players (or a player and an AI of a chosen difficulty) could play a full match over the network, keeping each side's board state in sync."
      }
    ]
  }
];
