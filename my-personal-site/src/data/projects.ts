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
  size?: "small";
};

export type ProjectPip = {
  src: string;
  label?: string;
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
  heroImageFit?: "contain";
  heroVideo?: string;
  heroVideoFit?: "contain";
  media?: {
    images?: ProjectImage[];
    audio?: ProjectAudio[];
    videos?: ProjectVideo[];
    coverVideo?: string;
    coverPip?: ProjectPip;
  };
  paper?: ProjectPaper;
};

export const technologiesWithLogos = new Set([
  "Python", "PyTorch", "React", "CSharp", "MySQL", "Docker", "Java", "RISC-V ISA", "SystemVerilog", "ROS2",
  "FastAPI", "AWS", "PostgreSQL", "Git", "Flask", "Azure DevOps"
]);

export const getLogoFilename = (tech: string) => {
  if (tech === "C#") return "CSharp";
  if (tech === "RISC-V ISA") return "RISC-V";
  return tech;
};

export const projects: Project[] = [
  {
    slug: "franka-roboswat",
    title: "Autonomous Ball Interception \u2013 Franka RoboSwat",
    subtitle: "ME450 Embedded Systems, Northwestern University",
    technologies: ["Python", "ROS2", "OpenCV", "Intel RealSense", "MoveIt"],
    date: "Dec. 2026",
    link: "https://github.com/LalCelik/Franka-RoboSwat",
    heroImage: "/franka-roboswat/franka-roboswat.jpg",
    summary:
      "Turned a Franka arm into an autonomous baseball batter: a single RealSense camera detects an incoming ball, predicts its trajectory, and the arm swings in to intercept it by switching between MoveIt Servo and standard MoveIt planning.",
    bullets: [
      "Developed an RGB-D perception pipeline for 3D ball tracking using synchronized color and depth streams, AprilTag-based camera calibration, and TF2 coordinate transformations.",
      "Implemented weighted least squares and projectile motion modeling to estimate ball position, velocity, and future trajectories, evaluating prediction accuracy using RMSE.",
      "Implemented autonomous interception planning using MoveIt and MoveIt Servo, profiling motion planning and execution latency on a 7-DOF Franka arm."
    ],
    details: [
      {
        heading: "Team",
        body: "Built as a four-person ME450 Embedded Systems final project with Danish Galebotswe, Jared Berry, and Hsuan-Hui Vankley Yi, splitting the stack into ball detection, trajectory prediction, calibration, and motion planning/interception."
      },
      {
        heading: "Ball Detection",
        body: "Detected the ball on every synchronized color/depth frame with classical OpenCV: a 0.3-1.5m depth gate removed the background, HSV thresholding segmented the ball's color, and the largest contour's convex hull was fit with an ellipse to get the ball's pixel center. The depth at that pixel (median of a 7x7 patch) combined with the camera ray from image_geometry gave the ball's 3D position in the camera frame, which tf2 then transformed into the robot's base frame using a transform recorded by an AprilTag-based calibration routine."
      },
      {
        heading: "Trajectory Prediction",
        body: "Fit the ball's position and velocity with a weighted least squares solve over a sliding window of recent detections, weighting each measurement by exponential recency decay (tau = 0.30s) and ridge-regularizing the normal equations for numerical stability. The fitted model was rolled out over an 0.8s horizon to find the first point where the predicted path crossed the robot's interception plane, which became the swing target."
      },
      {
        heading: "Interception & Motion Planning",
        body: "Used MoveIt Servo to hold the arm near a ready pose at low latency while waiting for a throw, then handed off to standard MoveIt motion planning once an interception point was found, clamping the target height to a safe range and blocking Servo output so the two controllers never fought over the arm. Time-optimal trajectory planning pushed the swing to the Franka's acceleration limits to close the gap between prediction and a flying ball."
      },
      {
        heading: "Lessons Learned",
        body: "The biggest challenge was latency between prediction and motion: synchronizing the depth and RGB frames first, then layering MoveIt Servo underneath MoveIt's planner, was what finally got the arm moving early enough to make contact. Future versions would add a second RealSense camera closer to the throwing path to reduce depth noise and open the door to tracking the thrower directly."
      }
    ],
    media: {
      videos: [
        {
          src: "/franka-roboswat/real-world-demo.mp4",
          caption: "Franka Ohtani intercepting a thrown ball in the real world."
        },
        {
          src: "/franka-roboswat/sim-demo.mp4",
          caption: "The same perception, prediction, and interception pipeline running in Rviz."
        }
      ],
      coverPip: {
        src: "/franka-roboswat/sim-demo.mp4",
        label: "RViz"
      }
    }
  },
  {
    slug: "self-balancing-robot",
    title: "Self-Balancing Robot (CE346)",
    subtitle: "Wildcat Wobble",
    technologies: ["C", "micro:bit v2", "IMU", "PID Control"],
    date: "Dec. 2026",
    link: "https://github.com/LalCelik/Wildcat-Wobble",
    summary:
      "Built a two-wheeled self-balancing robot on a BBC micro:bit V2, fusing IMU and encoder data in a 100Hz closed-loop PD controller, with an OLED face that reacts to ambient light.",
    bullets: [
      "Built a two-wheeled self-balancing robot with embedded C firmware, integrating IMU measurements, quadrature encoders, and PWM-based motor actuation.",
      "Implemented and tuned a 100 Hz closed-loop PD controller for upright stabilization, integrating I2C sensor communication and complementary filtering of accelerometer and gyroscope measurements for tilt estimation."
    ],
    details: [
      {
        heading: "Hardware",
        body: "Drove two Pololu 50:1 DC gearmotors through a DRV8833 H-bridge from a BBC micro:bit V2 (nRF52833), reading tilt and angular velocity from an MPU-6050 IMU over I2C and wheel position/velocity from a pair of 12 CPR quadrature encoders. A BH1750 ambient light sensor and a Qwiic OLED (SSD1306) gave the robot a face that reacts to its surroundings."
      },
      {
        heading: "Control Loop",
        body: "Fused accelerometer and gyroscope readings with a complementary filter to estimate tilt angle, then ran a tuned closed-loop PD controller at 100Hz that converted tilt error into PWM motor commands to keep the robot upright. Button A reset the encoder position, velocity, and tilt estimates for a clean restart; Button B triggered a full system reset."
      },
      {
        heading: "Facial Expressions",
        body: "Mapped ambient light readings from the BH1750 to three OLED facial expressions, wide-open eyes in normal or dark conditions, partially closed in bright light, and squeezed shut in very bright light, giving the balancing robot a simple way to react to its environment while it balanced."
      }
    ],
    heroVideo: "/balancing-robot/new-demo.mp4",
    media: {
      videos: [
        {
          src: "/balancing-robot/demo.mp4",
          size: "small"
        }
      ],
      coverVideo: "/balancing-robot/new-demo.mp4"
    }
  },
  {
    slug: "rigid-body-dynamics-simulation",
    title: "Rigid-Body Dynamics Simulation",
    subtitle: "Jack in a Cup",
    technologies: ["Python", "SymPy", "NumPy", "Numerical Methods"],
    date: "Dec. 2026",
    link: "https://github.com/LalCelik/Dynamics-Simulation",
    summary:
      "Simulated a square jack bouncing inside a shaken cup: derived the full equations of motion symbolically with SymPy, handled wall impacts with conservation of momentum, and animated the result.",
    bullets: [
      "Derived equations of motion for a 6-DOF planar rigid-body system using Euler\u2013Lagrange equations, rigid-body transformations, and collision constraints.",
      "Implemented elastic impact dynamics, PD control, and fourth-order Runge\u2013Kutta integration to simulate interactions between moving rigid bodies."
    ],
    details: [
      {
        heading: "System & Dynamics",
        body: "Modeled a cup (four walls, 3 degrees of freedom: x, y, theta) and a jack (a square, also 3 DOF) using homogeneous transformations and body velocities. Deriving the kinetic and potential energy of both bodies gave the Lagrangian, and the Euler-Lagrange equations were solved symbolically in SymPy to produce the equations of motion for the full 6-DOF system."
      },
      {
        heading: "Control",
        body: "Drove the cup along a sine-wave path in x and y with a PD controller that also kept it upright, so the jack inside had to react to a continuously shaking container rather than a static one."
      },
      {
        heading: "Impact Handling",
        body: "Tracked all four corners of the jack against the cup's walls as 16 collision constraints. When a constraint was violated, the colliding corner's velocity was updated using conservation of momentum and the Hamiltonian to produce a physically consistent elastic impact instead of letting the jack pass through the wall."
      },
      {
        heading: "Simulation",
        body: "Integrated the full system with fourth-order Runge-Kutta, checking for impacts at each step, and rendered the result as a Plotly animation of the jack bouncing inside the shaking cup."
      }
    ],
    heroVideo: "/jack_in_cup/jack_in_cup.mp4",
    heroVideoFit: "contain",
    media: {
      coverVideo: "/jack_in_cup/jack_in_cup.mp4"
    }
  },
  {
    slug: "vision-guided-pen-retrieval-arm",
    title: "Vision-Guided Pen Retrieval Arm",
    technologies: ["Python", "ROS2", "OpenCV", "Intel RealSense", "Interbotix PX100"],
    date: "Sep. 2026",
    link: "https://github.com/LalCelik/PenChallenge",
    heroImage: "/pen-retrieval-arm/robot1.png",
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
      videos: [
        {
          src: "/pen-retrieval-arm/pen-arm-demo.mp4",
          caption: "The calibrated pipeline running end to end: the arm locates the pen with the camera and hand-eye calibration, then moves in and grasps it."
        }
      ]
    }
  },
  {
    slug: "rrt-path-planner",
    title: "RRT Path Planner",
    subtitle: "Hackathon Project",
    technologies: ["Python", "Matplotlib"],
    date: "Dec. 2026",
    link: "https://github.com/LalCelik/RRTHackathon",
    heroImage: "/rrt-path-planner/rrt.gif",
    heroImageFit: "contain",
    summary:
      "A from-scratch 2D motion planner that grows a Rapidly-Exploring Random Tree (RRT) around random circular obstacles, using RRT*'s parent-selection step to connect a random start to a random goal with a short, collision-free path.",
    bullets: [
      "Implemented an RRT-based motion planner in Python from scratch, sampling random points and growing the tree with fixed-size steps while rejecting any step that collides with randomly generated circular obstacles.",
      "Added RRT*'s parent-selection step so each new vertex connects to the nearby vertex giving the shortest collision-free route from the start, then traced the final path back through parents once the goal was reached."
    ],
    details: [
      {
        heading: "Environment & Tree Growth",
        body: "Generated a 100x100 world with a random start, random goal, and up to 100 random circular obstacles (radius 0-10), skipping any circle that would cover the start or goal. Each iteration sampled a random point, found the nearest existing tree vertex, and took a fixed-size step toward it, checking collisions by projecting each obstacle's center onto the new segment and rejecting the step if that closest point fell within the obstacle's radius."
      },
      {
        heading: "Parent Selection (RRT*)",
        body: "Rather than always attaching a new vertex to its nearest neighbor, searched nearby vertices within a fixed radius and connected to whichever one gave the shortest collision-free path back to the start, improving path quality over plain RRT without the full rewiring step of true RRT*."
      },
      {
        heading: "Reaching the Goal",
        body: "Once any vertex came within one step of the goal, connected the goal to the cheapest such vertex and traced the path back through parent pointers, plotting the final tree and path with Matplotlib."
      }
    ]
  },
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
      href: "/handwritten-math/HMER_Research_Project.pdf",
      label: "Read the full paper (PDF)"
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
    heroImage: "/processor-design/fpga.png"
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
    link: "https://github.com/LalCelik/OOD-Battleship",
    heroImage: "/battleship/header.png",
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
