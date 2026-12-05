window.PORTFOLIO_SHOWCASE = {
  "latest": [
    {
      "id": "safeworld",
      "name": "Safeworld",
      "discipline": "Simulation & Product Design",
      "description": "Tools for capturing human motion and testing robots in realistic scenes.",
      "slides": [
        {
          "type": "overview",
          "featureGroup": "motion-capture",
          "presentation": "capture-overview",
          "aspectRatio": 1.7777777777777777,
          "label": "Human Motion Capture App",
          "screens": [
            {
              "src": "/assets/safeworld/mocap/facing.jpg?v=806387b9c099",
              "alt": "The camera detects the person and automatically fits the guide to their body."
            },
            {
              "src": "/assets/safeworld/mocap/trim.jpg?v=2925a009a4f5",
              "alt": "Drag the timeline handles to keep only the useful part of a take."
            },
            {
              "src": "/assets/safeworld/mocap/mesh.jpg?v=b112c0fda4df",
              "alt": "Inspect the generated human motion in a three-dimensional preview."
            },
            {
              "src": "/assets/safeworld/mocap/library.jpg?v=c61c7be4d665",
              "alt": "Search motion names and select multiple captures to upload to the simulation platform."
            }
          ],
          "detail": {
            "title": "Capture human motion for simulation.",
            "description": "Help our team create 3D character motion faster by turning real-world movements into animation. Check the mesh result against the original video for accuracy before bringing it into a simulation scene.",
            "facts": [
              {
                "label": "Role",
                "values": [
                  "Product & Interaction Design",
                  "iOS Prototyping"
                ]
              },
              {
                "label": "Timeline",
                "values": [
                  "Sep–Oct 2026"
                ]
              },
              {
                "label": "Tools",
                "values": [
                  "Xcode",
                  "SwiftUI"
                ]
              },
              {
                "label": "Focus",
                "values": [
                  "Motion Capture for Simulation"
                ]
              }
            ],
            "sections": [
              {
                "title": "Set the starting direction.",
                "body": "Choose which way the person faces before recording. The saved direction matches the character’s facing arrow in the simulation platform, so the team knows the motion’s starting direction and spends less time adjusting and testing it.",
                "demo": {
                  "src": "/assets/safeworld/mocap/facing.mp4?v=c29d9df66321",
                  "poster": "/assets/safeworld/mocap/facing.jpg?v=806387b9c099",
                  "label": "Choose a starting direction that matches the simulation character"
                }
              },
              {
                "title": "Give everyone time to get ready.",
                "body": "A short countdown gives the camera operator and performer time to get ready together.",
                "demo": {
                  "src": "/assets/safeworld/mocap/countdown.mp4?v=81e8e626ac9f",
                  "poster": "/assets/safeworld/mocap/countdown.jpg?v=c46286e00de0",
                  "label": "Choose a self-timer and record a movement"
                }
              },
              {
                "title": "Process the useful part.",
                "body": "Users drag the start and end of the timeline to remove setup, pauses and retries. Sending a shorter, useful clip means less video to process and a shorter wait for the mesh.",
                "demo": {
                  "src": "/assets/safeworld/mocap/trim.mp4?v=1627a6b5685d",
                  "poster": "/assets/safeworld/mocap/trim.jpg?v=2925a009a4f5",
                  "label": "Trim a take before generating its motion"
                }
              },
              {
                "title": "Check the movement against the video.",
                "body": "The source video and 3D mesh share the same preview area. Switching between them makes it easier to spot a missed movement, an incorrect direction or a pose that needs another take.",
                "demo": {
                  "src": "/assets/safeworld/mocap/comparison.mp4?v=4b60525f7b54",
                  "poster": "/assets/safeworld/mocap/mesh.jpg?v=b112c0fda4df",
                  "label": "Compare the original video with the generated mesh"
                }
              },
              {
                "title": "Find motions and upload them together.",
                "body": "Search “walk” to find matching motions, then select several and upload them to the simulation platform in one batch.",
                "demo": {
                  "src": "/assets/safeworld/mocap/library.mp4?v=b098ab866892",
                  "poster": "/assets/safeworld/mocap/library.jpg?v=c61c7be4d665",
                  "label": "Search for walk, select three motions, and upload them together"
                }
              }
            ]
          }
        },
        {
          "type": "video-gallery",
          "featureGroup": "simulation-scenes",
          "label": "Sim-ready Scenes",
          "aspectRatio": 1.7777777777777777,
          "videos": [
            {
              "label": "Warehouse Pick & Convey",
              "type": "video",
              "src": "/assets/safeworld/pick-and-convey.mp4",
              "poster": "/assets/safeworld/pick-and-convey-poster.jpg",
              "aspectRatio": 1.7777777777777777
            },
            {
              "label": "GM Warehouse",
              "type": "video",
              "src": "/assets/safeworld/gm-warehouse.mp4",
              "poster": "/assets/safeworld/gm-warehouse-poster.jpg",
              "aspectRatio": 1.7777777777777777
            },
            {
              "label": "Home — Kitchen",
              "type": "video",
              "src": "/assets/safeworld/home-kitchen.mp4",
              "poster": "/assets/safeworld/home-kitchen-poster.jpg",
              "aspectRatio": 1.7777777777777777
            },
            {
              "label": "Home — Living Room",
              "type": "video",
              "src": "/assets/safeworld/home-living.mp4",
              "poster": "/assets/safeworld/home-living-poster.jpg",
              "aspectRatio": 1.7777777777777777
            },
            {
              "label": "Warehouse — Isaac Sim",
              "type": "video",
              "src": "/assets/safeworld/warehouse-isaac-sim.mp4?v=67f6906b2d24",
              "poster": "/assets/safeworld/warehouse-isaac-sim-poster.jpg?v=5ae0ae78ea8c",
              "aspectRatio": 1.7777777777777777
            },
            {
              "label": "Gritt — Solar Installation",
              "type": "video",
              "src": "/assets/safeworld/gritt-solar-installation.mp4?v=0533c40fc9f8",
              "poster": "/assets/safeworld/gritt-solar-installation-poster.jpg?v=f87aa2cef6cc",
              "aspectRatio": 1.7777777777777777
            }
          ]
        },
        {
          "type": "video-gallery",
          "featureGroup": "simulation-scenarios",
          "label": "Standards-aligned Simulations",
          "itemLabel": "simulation",
          "showSceneLabel": true,
          "aspectRatio": 1.7777777777777777,
          "videos": [
            {
              "label": "Ladder Passage · Straight",
              "type": "video",
              "src": "/assets/safeworld/scenarios/ladder-straight.mp4",
              "poster": "/assets/safeworld/scenarios/ladder-straight-poster.jpg",
              "aspectRatio": 1.7777777777777777
            },
            {
              "label": "Ladder Passage · Left Turn",
              "type": "video",
              "src": "/assets/safeworld/scenarios/ladder-left-turn.mp4",
              "poster": "/assets/safeworld/scenarios/ladder-left-turn-poster.jpg",
              "aspectRatio": 1.7777777777777777
            },
            {
              "label": "Emergency Egress · Pass",
              "type": "video",
              "src": "/assets/safeworld/scenarios/emergency-egress-pass.mp4",
              "poster": "/assets/safeworld/scenarios/emergency-egress-pass-poster.jpg",
              "aspectRatio": 1.7777777777777777
            },
            {
              "label": "Emergency Egress · Collision Failure",
              "type": "video",
              "src": "/assets/safeworld/scenarios/emergency-egress-fail.mp4",
              "poster": "/assets/safeworld/scenarios/emergency-egress-fail-poster.jpg",
              "aspectRatio": 1.7777777777777777
            }
          ]
        }
      ],
      "sequential": true
    },
    {
      "id": "masii",
      "name": "Masii",
      "discipline": "App Experience and Design Systems",
      "description": "A daily giving app connecting small actions, rewards and personal impact.",
      "sequential": true,
      "slides": [
        {
          "label": "Overview",
          "type": "overview",
          "presentation": "masii-project-overview",
          "aspectRatio": 1.7777777777777777,
          "screens": [
            {
              "src": "/assets/masii/overview-home.png",
              "alt": "Home brings together the next daily action, MAS balance and rewards."
            },
            {
              "src": "/assets/masii/overview-chat.png",
              "alt": "Chat lets members record a good deed with a message and photo."
            },
            {
              "src": "/assets/masii/overview-prize.png",
              "alt": "A reward detail screen explains the prize and how to participate."
            },
            {
              "src": "/assets/masii/overview-goodprint.png",
              "alt": "GoodPrint breaks giving down by cause and connects it to contribution records."
            }
          ],
          "detail": {
            "title": "Make giving part of everyday life.",
            "description": "Masii helps members build a daily giving habit: complete small acts of kindness, earn MAS points, and see the causes their membership supports.",
            "facts": [
              {
                "label": "Role",
                "values": [
                  "Product Builder"
                ]
              },
              {
                "label": "Timeline",
                "values": [
                  "30 days · 2026"
                ]
              },
              {
                "label": "Skills",
                "values": [
                  "Product Design",
                  "Design Systems",
                  "Prototyping"
                ]
              },
              {
                "label": "Tools",
                "values": [
                  "Figma",
                  "Claude Code",
                  "Midjourney"
                ]
              }
            ],
            "sections": [
              {
                "title": "The challenge",
                "body": "The monthly membership model was already defined. My task was to make the app useful beyond the payment: give members a clear daily action, a reason to come back and a way to see the good they support."
              },
              {
                "title": "My role",
                "body": "I translated the product PRD into the app’s information architecture, user flows and design system. I designed and prototyped onboarding and the main product tabs, including loading, empty, error and success states."
              },
              {
                "title": "How I approached it",
                "body": "I started with the product brief and a review of charity, prize and social apps. I used those findings to keep the next action clear, explain rewards and costs, and make giving records easy to follow."
              },
              {
                "title": "What I delivered",
                "body": "An interactive prototype and reusable design system, covering roughly 150 screens across onboarding and five main tabs. The next four cards show the selected Alpha Launch journeys: daily actions, joining, rewards and giving records."
              }
            ]
          }
        },
        {
          "label": "Daily Moves",
          "type": "video",
          "src": "/assets/masii/daily-move-alpha-iphone.mp4?v=masii-stories-20261102",
          "poster": "/assets/masii/daily-move-alpha-iphone-poster.jpg?v=masii-stories-20261102",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "Daily Moves",
            "description": "From choosing a mission to recording a good deed and seeing the MAS it earns.",
            "sections": [
              {
                "title": "The challenge",
                "body": "People need guidance to turn good intentions into concrete actions that help others, and motivation to keep spreading kindness."
              },
              {
                "title": "The design decision",
                "body": "Mission context carries into Chat, where members can describe an action and add a photo. Completion feedback connects the action to the MAS earned."
              },
              {
                "title": "Delivered",
                "body": "Task guidance, text and photo capture, completion feedback, and an updated MAS balance."
              }
            ]
          }
        },
        {
          "label": "Choose Your Good",
          "type": "video",
          "src": "/assets/masii/personal-giving-iphone.mp4?v=masii-stories-20261102",
          "poster": "/assets/masii/personal-giving-iphone-poster.jpg?v=masii-stories-20261102",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "Choose Your Good",
            "description": "Make joining feel personal before asking members to choose a plan.",
            "sections": [
              {
                "title": "The challenge",
                "body": "Choosing a membership is a commitment. The flow needed to connect that decision to the causes a member cares about."
              },
              {
                "title": "The design decision",
                "body": "Cause selection comes first. A side-by-side plan comparison makes the options easier to scan, while a welcome confirmation leads directly to Home."
              },
              {
                "title": "Delivered",
                "body": "Cause preferences, three plan options, and a confirmed transition into the everyday experience."
              }
            ]
          }
        },
        {
          "label": "Drops & Rewards",
          "type": "video",
          "src": "/assets/masii/drops-rewards-iphone.mp4?v=masii-stories-20261102",
          "poster": "/assets/masii/drops-rewards-iphone-poster.jpg?v=masii-stories-20261102",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "Drops & Rewards",
            "description": "Give earned MAS a clear next use through extra Drop entries.",
            "sections": [
              {
                "title": "The challenge",
                "body": "After earning MAS, members need to understand what it can be used for and what an extra entry will cost."
              },
              {
                "title": "The design decision",
                "body": "The boost sheet keeps the decision in the reward flow. Entry count and MAS cost update together, making the exchange clear before confirmation."
              },
              {
                "title": "Delivered",
                "body": "Prize details, MAS quantity controls, visible cost feedback, and confirmation of the entries added."
              }
            ]
          }
        },
        {
          "label": "Visible Impact",
          "type": "video",
          "src": "/assets/masii/visible-impact-iphone.mp4?v=masii-stories-20261102",
          "poster": "/assets/masii/visible-impact-iphone-poster.jpg?v=masii-stories-20261102",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "Visible Impact",
            "description": "Follow a giving total back to the causes and records behind it.",
            "sections": [
              {
                "title": "The challenge",
                "body": "A giving total is easy to show, but it does not explain where the support went."
              },
              {
                "title": "The design decision",
                "body": "GoodPrint connects that total to individual causes, supported charities, and dated records. Members can move from the overview into a specific cause."
              },
              {
                "title": "Delivered",
                "body": "A giving breakdown with a cause-detail view and a readable history of contributions."
              }
            ]
          }
        }
      ]
    },
    {
      "id": "ecovacs",
      "name": "Ecovacs Robotics",
      "discipline": "DEEBOT X2 · Product Design",
      "description": "Less setup. Fewer settings. A clearer view of what the robot is doing.",
      "sequential": true,
      "slides": [
        {
          "label": "Overview",
          "type": "image",
          "src": "/work/ecovacs/hero-no-shadows.png",
          "alt": "Four DEEBOT X2 screens: mapping, AI hosting, the cleaning report and pet settings.",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "Making the DEEBOT X2 easier to use.",
            "description": "ECOVACS positioned the DEEBOT X2 as an autonomous cleaner. Customers still had to fix maps, choose from more than ten settings, and worry about pet-waste accidents. I led the app design to make setup and everyday cleaning easier.",
            "facts": [
              {
                "label": "Role",
                "values": [
                  "Product Designer"
                ]
              },
              {
                "label": "Team",
                "values": [
                  "Product Design",
                  "Software Engineering",
                  "Machine Learning",
                  "Hardware R&D",
                  "Product Management"
                ]
              },
              {
                "label": "Skills",
                "values": [
                  "Product Strategy",
                  "Research Synthesis",
                  "Interaction Design",
                  "System Logic",
                  "Prototyping"
                ]
              },
              {
                "label": "Timeline",
                "values": [
                  "May–Aug 2024",
                  "12 weeks"
                ]
              }
            ],
            "sections": [
              {
                "title": "What users struggled with",
                "panels": [
                  {
                    "title": "Too much setup",
                    "body": "Before the first clean, people still had to divide rooms, fix map boundaries and add virtual walls."
                  },
                  {
                    "title": "Too many settings",
                    "body": "Suction, water and repeat passes added up to more than ten choices, with little help choosing."
                  },
                  {
                    "title": "Pet-waste accidents",
                    "body": "If the robot ran over pet waste, it could spread it across the home. One accident could destroy trust."
                  }
                ]
              },
              {
                "title": "In their words",
                "quotes": [
                  {
                    "text": "I thought it was automatic, but I still had to redraw the map myself.",
                    "name": "Robert Rose",
                    "avatar": "/work/ecovacs/avatar-1.jpg"
                  },
                  {
                    "text": "There are too many cleaning settings. I don't know which one to choose.",
                    "name": "Alex Smith",
                    "avatar": "/work/ecovacs/avatar-2.jpg"
                  },
                  {
                    "text": "If it runs over pet waste, that's a disaster. I'd completely lose trust.",
                    "name": "Jessica Davis",
                    "avatar": "/work/ecovacs/avatar-3.jpg"
                  }
                ]
              },
              {
                "title": "Three design priorities",
                "body": "Reduce the decisions people have to make, and explain the choices that still matter.",
                "panels": [
                  {
                    "title": "Make the first map automatic",
                    "body": "Let the robot generate, divide and label the map. People review it and make corrections only when needed."
                  },
                  {
                    "title": "Let AI handle routine settings",
                    "body": "Use room and floor information to choose a cleaning strategy. Keep custom settings available for people who need them."
                  },
                  {
                    "title": "Explain pet-safety limits",
                    "body": "Make waste avoidance easy to find. Explain conflicting settings before asking users to choose between them."
                  }
                ]
              },
              {
                "title": "After launch",
                "panels": [
                  {
                    "title": "A simpler first clean",
                    "body": "Automatic mapping reduced the manual room editing and long setup before cleaning could begin."
                  },
                  {
                    "title": "AI cleaning became the default",
                    "body": "People let the system choose the cleaning strategy instead of tuning each setting by hand."
                  },
                  {
                    "title": "More confidence around pets",
                    "body": "Waste detection and a clear avoidance mode addressed the accident that worried pet owners most."
                  }
                ]
              },
              {
                "title": "Explore the shipped flows",
                "body": "The next cards show how those decisions work in the product.",
                "cardLinks": [
                  {
                    "slide": "AI Auto Mapping",
                    "description": "Create and review the home map."
                  },
                  {
                    "slide": "AI Hosting Mode",
                    "description": "Let the robot choose routine cleaning settings."
                  },
                  {
                    "slide": "Pet Mode",
                    "description": "Turn on pet-waste avoidance."
                  },
                  {
                    "slide": "YIKO Voice",
                    "description": "Start and adjust cleaning by voice."
                  },
                  {
                    "slide": "Guided Custom Cleaning",
                    "description": "Set cleaning preferences for each room."
                  },
                  {
                    "slide": "Smart Scheduling Across Modes",
                    "description": "Schedule cleaning tasks across maps and modes."
                  }
                ]
              }
            ]
          }
        },
        {
          "label": "AI Auto Mapping",
          "type": "video",
          "src": "/assets/ecovacs/mapping-iphone.mp4?v=7d62e511b3e1",
          "poster": "/assets/ecovacs/mapping-iphone-poster.jpg?v=5ae0eaf85a4e",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "AI Auto Mapping",
            "description": "Watch the map take shape as the robot explores, then name the completed floor.",
            "sections": [
              {
                "title": "The problem",
                "body": "A first clean should not begin with drawing rooms by hand. A long scan also needs clear feedback and a safe way to stop."
              },
              {
                "title": "The design",
                "body": "The robot builds and labels the map. Progress stays visible; an exit warning explains when leaving would lose the scan. Naming comes after the map is ready."
              },
              {
                "title": "The experience",
                "body": "Guided setup, mapping controls, an interruption warning and a named floor map."
              }
            ],
            "comparison": {
              "before": {
                "src": "/work/ecovacs/before-mapping.png",
                "alt": "Original map editor with room boundaries and virtual-wall tools",
                "label": "Before"
              },
              "afterLabel": "After"
            }
          }
        },
        {
          "label": "AI Hosting Mode",
          "type": "video",
          "src": "/assets/ecovacs/hosting-iphone.mp4?v=69cd5cee14fc",
          "poster": "/assets/ecovacs/hosting-iphone-poster.jpg?v=ec879d9b1757",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "AI Hosting Mode",
            "description": "Turn on AI, follow the clean, and see which rooms needed more attention.",
            "sections": [
              {
                "title": "The problem",
                "body": "More than ten cleaning settings made it hard to know what to choose. Removing them without explanation would make AI harder to trust."
              },
              {
                "title": "The design",
                "body": "The Off/On control makes the AI state clear. A short confirmation explains it before cleaning starts. After the run, room colors show where more dirt was found."
              },
              {
                "title": "The experience",
                "body": "Continuous cleaning progress, followed by a report that switches between dirt levels and the cleaning route. Manual preferences stay available."
              }
            ],
            "comparison": {
              "before": {
                "src": "/work/ecovacs/before-cleaning.png",
                "alt": "Original cleaning screen with manual mode, water, passes and efficiency controls",
                "label": "Before",
                "focus": "settings"
              },
              "afterLabel": "After"
            }
          }
        },
        {
          "label": "Pet Mode",
          "type": "video",
          "src": "/assets/ecovacs/pet-iphone.mp4?v=d4ef58179d77",
          "poster": "/assets/ecovacs/pet-iphone-poster.jpg?v=60be9a2fcd4b",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "Pet Mode",
            "description": "Make pet safety a visible choice, including the trade-off behind it.",
            "sections": [
              {
                "title": "The problem",
                "body": "Customers complained that the robot ran over pet waste and spread it across their rugs. The photos below show the dirty carpet and the waste left on the roller brush. Avoiding the mess mattered more than adding another cleaning setting.",
                "gallery": {
                  "images": [
                    {
                      "src": "/work/ecovacs/before-pet-rug.png",
                      "alt": "Customer complaint photo showing pet waste smeared across a living-room rug."
                    },
                    {
                      "src": "/work/ecovacs/before-pet-robot.png",
                      "alt": "Customer complaint photo showing pet waste on the robot underside and roller brush."
                    }
                  ],
                  "caption": "Customer complaint photos: the mess left on the rug and inside the robot."
                }
              },
              {
                "title": "The design",
                "body": "Pet setup leads into Lab Features. Enabling a mode checks its detection requirement, then asks for confirmation before switching off a conflicting setting."
              },
              {
                "title": "The experience",
                "body": "Pet setup, obstacle-detection controls, an explicit conflict warning and confirmed avoidance settings."
              }
            ]
          }
        },
        {
          "label": "YIKO Voice",
          "type": "video",
          "src": "/assets/ecovacs/voice-iphone.mp4?v=9a64e0d16f14",
          "poster": "/assets/ecovacs/voice-iphone-poster.jpg?v=ff5ecf1b9828",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "YIKO Voice",
            "description": "Keep voice control, language, history and feedback in one place.",
            "sections": [
              {
                "title": "The problem",
                "body": "Hands-free control needs settings people can find. They also need to know what changes when the assistant is turned off."
              },
              {
                "title": "The design",
                "body": "YIKO settings group voice activation, interaction logs, robot language and feedback. A confirmation explains the effect of disabling voice before the change is applied."
              },
              {
                "title": "The experience",
                "body": "Editable voice settings, a turn-off confirmation, language selection, logs and a feedback form."
              }
            ]
          }
        },
        {
          "label": "Guided Custom Cleaning",
          "type": "video",
          "src": "/assets/ecovacs/guided-iphone.mp4?v=568a26272800",
          "poster": "/assets/ecovacs/guided-iphone-poster.jpg?v=595ca1c25e07",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "Guided Custom Cleaning",
            "description": "Set cleaning preferences room by room.",
            "sections": [
              {
                "title": "The problem",
                "body": "Different rooms need different care. One room may need stronger suction and two passes; another may only need mopping."
              },
              {
                "title": "The design",
                "body": "Tap a room to edit its cleaning mode, suction, water and passes. Each room keeps its own settings. Small map badges show the choices."
              },
              {
                "title": "The experience",
                "body": "Direct room selection, draggable controls and a saved routine that remembers each room."
              }
            ]
          }
        },
        {
          "label": "Smart Scheduling Across Modes",
          "type": "video",
          "src": "/assets/ecovacs/scheduling-iphone.mp4?v=e3b0346228ef",
          "poster": "/assets/ecovacs/scheduling-iphone-poster.jpg?v=641656376728",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "Smart Scheduling Across Modes",
            "description": "Set a time, choose the task and reuse the routine.",
            "sections": [
              {
                "title": "The problem",
                "body": "A useful schedule needs more than a start time. People may want the whole home, a particular room or a custom area cleaned on different days."
              },
              {
                "title": "The design",
                "body": "Time, repeat days and tasks stay in fixed positions. Days are always available. Each saved map remembers its room selection, and every check sits inside the room it marks."
              },
              {
                "title": "The experience",
                "body": "Time and repeat controls, mode selection, map-based tasks and a saved routine."
              }
            ]
          }
        }
      ]
    }
  ],
  "playground": [
    {
      "id": "varsity",
      "title": "Varsity Tutors",
      "category": "Product design",
      "year": "2025",
      "image": "/assets/playground/varsity-poster.jpg?v=3dca0f25b3fb",
      "href": "/varsity-dashboard/",
      "description": "See what a child learned, find skills that need support, and choose what to practice next.",
      "poster": "/assets/playground/varsity-poster.jpg?v=3dca0f25b3fb",
      "video": "/assets/playground/varsity-loop.mp4?v=67bd406a85a1",
      "presentation": "inset-web",
      "aspectRatio": 1.3333333333333333,
      "mediaAspectRatio": 1.40625,
      "embed": "/varsity-dashboard/",
      "detail": {
        "title": "Varsity Tutors — A clearer view of learning",
        "description": "Help parents see what their child learned, understand where they need support, and choose what to practice next.",
        "href": "/varsity-dashboard/",
        "linkLabel": "Open the interactive dashboard",
        "facts": [
          {
            "label": "My role",
            "values": [
              "Product Builder",
              "Research synthesis · Data strategy · UX/UI · Testing"
            ]
          },
          {
            "label": "Team",
            "values": [
              "CMU MSLE Capstone",
              "With Varsity Tutors"
            ]
          },
          {
            "label": "Timeline",
            "values": [
              "8 weeks · 2025"
            ]
          },
          {
            "label": "Tools",
            "values": [
              "Figma · FigJam"
            ]
          }
        ],
        "sections": [
          {
            "title": "The problem: parents could not see the learning",
            "body": "After a tutoring session, parents received a long transcript. It showed the conversation, but did not explain which skills their child understood or where they were stuck. That made it hard to judge whether tutoring was helping, or decide how to help at home. For a subscription service, that uncertainty also affects whether parents choose to renew.",
            "image": {
              "src": "/work/varsity/old-transcripts.png",
              "alt": "The original unstructured session transcripts provided to parents",
              "caption": "Before: parents had to piece together progress from a raw transcript."
            }
          },
          {
            "title": "Start with the questions parents already ask",
            "body": "We reviewed learning-science research, interviewed Varsity Tutors experts, surveyed 104 parents, and held parent interviews. I helped synthesize the findings and defined how transcript evidence could become skills, mastery levels, and useful feedback.",
            "panels": [
              {
                "title": "Did my child learn?",
                "body": "Show what was practiced and understood, rather than only attendance or grades."
              },
              {
                "title": "Were they engaged?",
                "body": "Make focused learning time visible and explain what the measure means."
              },
              {
                "title": "What can I do next?",
                "body": "Connect the report to a worked example, a practice sheet, or a conversation at home."
              }
            ],
            "image": {
              "src": "/work/varsity/journey-blueprint.png",
              "alt": "Parent journey mapping from finding tutoring to deciding whether to renew",
              "caption": "The largest information gap appeared during and after sessions."
            }
          },
          {
            "title": "The trade-offs",
            "body": "We considered several ways to help families. These choices kept the first version focused and its feedback easier to trust.",
            "panels": [
              {
                "title": "Improve visibility before rebuilding tutoring",
                "body": "Standardizing every tutor’s process required deeper changes to workflows and systems. We focused on the parent experience so families could understand the value of sessions sooner."
              },
              {
                "title": "Organize around questions, not research categories",
                "body": "The first layout gave each research question its own section. Parents still had to assemble an answer. We regrouped the information around progress and engagement."
              },
              {
                "title": "Remove an unreliable emotion check-in",
                "body": "Parents wanted to know how their child felt, but some doubted that children would answer a self-report honestly. We removed it rather than present an uncertain signal as fact."
              },
              {
                "title": "Use readable mastery levels",
                "body": "A precise score was hard to interpret. Mastered, Familiar, and Need Support give parents a clearer starting point, with accuracy and practice count available as evidence."
              }
            ]
          },
          {
            "title": "Testing changed the structure",
            "body": "We tested the first MVP with four parents of children in grades 5–8 using think-aloud sessions. They struggled to find a starting point, found some labels too technical, and still did not know what to do next. I used that feedback to revise the structure and the path from information to action.",
            "gallery": {
              "layout": "documents",
              "images": [
                {
                  "src": "/work/varsity/explore-before.png",
                  "alt": "Earlier dashboard information structure explored during the project"
                },
                {
                  "src": "/work/varsity/explore-after.png",
                  "alt": "Revised dashboard structure with clearer progress and support entry points"
                }
              ],
              "caption": "We compared several layouts before settling on the final direction."
            }
          },
          {
            "title": "Iteration 1 — guide the first click",
            "body": "Earlier homepages packed in more data. The revised homepage gives parents a clear choice: review the latest session or check progress across the subject. Schedule and learning history remain nearby.",
            "image": {
              "src": "/work/varsity/homepage-final.png",
              "alt": "Final homepage with session overview and skill breakdown entry points",
              "caption": "Home: choose a question before looking at the details."
            }
          },
          {
            "title": "Iteration 2 — connect each skill to an example and a next step",
            "body": "The session report starts with three measures and short explanations. Parents switch between skills to improve and skills mastered, then choose a skill to see a matching example. The growth chart adds context across sessions; the at-home cards turn that information into something parents can do.",
            "image": {
              "src": "/work/varsity/so-skills.png",
              "alt": "Session skill tabs with a selected skill and its worked example",
              "caption": "A skill name and its example stay together, so parents can understand what the label means."
            }
          },
          {
            "title": "Iteration 3 — show the evidence behind a label",
            "body": "The skill table combines mastery, domain, and keyword filters so parents can find a specific area quickly. Each skill shows accuracy and practice count. In the interactive version, opening a row reveals the evidence and a link back to the relevant session.",
            "image": {
              "src": "/work/varsity/sb-table.png",
              "alt": "Filterable skill table with correctness rate and practice count",
              "caption": "Skill Breakdown: find an area that needs support and check the numbers behind it."
            }
          },
          {
            "title": "What this prototype demonstrates",
            "body": "The demo connects Home, Session Overview, and Skill Breakdown. Hover over a chart bar to compare Alex with the platform average, switch skill tabs, open practice materials, or filter the skill table. The frontend uses illustrative data to demonstrate these interactions."
          },
          {
            "title": "What still needs validation",
            "body": "The small testing group helped us improve clarity, but it was younger than the original grades 10–12 audience. Further testing with Varsity families and human review of AI-generated feedback would be needed before measuring whether the dashboard improves long-term engagement or renewal."
          }
        ]
      }
    },
    {
      "id": "bumble",
      "title": "Bumble Interest Cards",
      "category": "Exploration",
      "year": "2025",
      "image": "/work/covers/bumble-cutout.png",
      "description": "An exploration of interest cards and connection."
    },
    {
      "id": "kwai",
      "title": "Kwai Guild Dashboard",
      "category": "Product design",
      "year": "2024",
      "presentation": "inset-web",
      "aspectRatio": 1.7777777777777777,
      "image": "/assets/playground/kwai-poster.jpg?v=9748c1812ffa",
      "video": "/assets/playground/kwai-loop.mp4?v=8b3dd0140554",
      "poster": "/assets/playground/kwai-poster.jpg?v=9748c1812ffa",
      "href": "/kwai-dashboard/",
      "embed": "/kwai-dashboard/",
      "tags": [
        "B2B SaaS",
        "Live streaming",
        "Data analytics"
      ],
      "description": "A dashboard for guild managers to track creator performance and follow up on declining activity.",
      "detail": {
        "title": "Kwai Guild Dashboard",
        "linkLabel": "Open the interactive dashboard",
        "facts": [
          {
            "label": "My role",
            "values": [
              "Product Builder",
              "User research · UX/UI · Interaction design"
            ]
          },
          {
            "label": "Team & platform",
            "values": [
              "Kuaishou / Kwai",
              "Voyager · PC web"
            ]
          },
          {
            "label": "Timeline",
            "values": [
              "4 weeks",
              "2024"
            ]
          },
          {
            "label": "Methods & tools",
            "values": [
              "6 manager interviews",
              "Surveys · platform data · Figma"
            ]
          }
        ],
        "steps": [
          "Review guild trends",
          "Find a creator at risk",
          "Plan a check-in",
          "Export the report"
        ],
        "sections": [
          {
            "title": "Project background",
            "body": "Kwai’s live-streaming business works with guilds: agencies that recruit creators, coach them and earn a commission on their performance. Voyager is the platform those agencies use. Managers needed a clearer way to understand the whole roster and notice when a creator’s earnings or activity started to slip."
          },
          {
            "title": "My role and the problem to solve",
            "body": "I researched how guild managers made day-to-day decisions and designed a weekly reporting and churn-alert dashboard. The problem was scattered, late information. Managers pieced together revenue, live hours and individual updates, so comparing creators and catching a decline took too much work."
          },
          {
            "title": "Research: understand the decisions first",
            "body": "I interviewed six managers from top, mid-level and emerging guilds. I combined those conversations with surveys, behavioral and platform data, and input from the operations team who worked with guilds every day. Three needs kept coming up.",
            "panels": [
              {
                "title": "One dependable view",
                "body": "Managers relied on intuition and creator updates because timely performance data was hard to find."
              },
              {
                "title": "A fair comparison",
                "body": "A large revenue number alone did not explain who was improving. Managers needed growth and activity alongside earnings."
              },
              {
                "title": "An early signal",
                "body": "Managers wanted to know who needed a conversation before a quiet week turned into a creator leaving."
              }
            ]
          },
          {
            "title": "Turn the findings into four useful views",
            "body": "Each part of the dashboard answers a question a manager already has. The aim is to shorten the path from seeing a number to knowing what to do next.",
            "panels": [
              {
                "title": "How is the guild doing?",
                "body": "Diamonds earned, live hours, active creators and roster size share one reporting period. The trend adds context to the headline numbers."
              },
              {
                "title": "Who is growing?",
                "body": "Income tiers show the number of creators reaching $50+, $600+ and $800+ per month. Top performers pair revenue growth with live hours."
              },
              {
                "title": "Who needs support?",
                "body": "Retention alerts put declining earnings beside effective broadcast days. A creator detail view keeps the evidence and the next step together."
              }
            ]
          },
          {
            "title": "The interaction: from an alert to a check-in",
            "body": "Start with a guild trend, then open retention alerts. Search for a creator and inspect the revenue change, live hours and active days. Save a short follow-up note and a time to check in; the planned status appears back in the roster. The weekly report exports the selected data and follow-up context as a CSV."
          },
          {
            "title": "What I refined for this interactive version",
            "body": "The original overview showed day-, week- and month-over-month deltas together. This version uses one selected period across the metrics, chart and table, so comparisons stay consistent. The overview previews the most urgent creators, while the full alert list remains one click away. Clearer type, fixed table columns and an in-place detail drawer reduce the amount of scanning and page switching. This frontend rebuild uses illustrative workspace data."
          },
          {
            "title": "The original 2024 design",
            "body": "The original dashboard established the four headline metrics and their comparisons. These archived screens show the starting point for the current visual and interaction refinement.",
            "image": {
              "src": "/work/kwai-guild-dashboard/original-01.png",
              "alt": "Original 2024 Kwai overview highlighting revenue, live hours, active streamers and total streamers.",
              "caption": "Original case-study screen · Guild data overview"
            }
          },
          {
            "title": "Make risk visible before a creator leaves",
            "body": "The original churn view ranked creators by income decline and placed broadcast days beside the change. That relationship remains central to the new frontend: the alert points to a person and opens the context needed for a useful conversation.",
            "image": {
              "src": "/work/kwai-guild-dashboard/original-04.png",
              "alt": "Original 2024 churn-alert design with declining earnings and effective broadcast days.",
              "caption": "Original case-study screen · Churn alerts"
            }
          },
          {
            "title": "Original project outcomes",
            "body": "The original case study reports that identifying an at-risk creator fell from about 20 minutes to 7, retention in top-performing guilds rose about 20% in the month after launch, and managers reported 40% more confidence in tier and promotion decisions. These are the reported outcomes of the original project.",
            "panels": [
              {
                "title": "20 min → 7 min",
                "body": "Time to identify an at-risk creator, as reported in the original case study."
              },
              {
                "title": "+20% retention",
                "body": "Reported change in top-performing guilds in the month after the original launch."
              },
              {
                "title": "+40% confidence",
                "body": "Managers’ reported confidence in tier and promotion decisions."
              }
            ]
          },
          {
            "title": "What I learned",
            "body": "A dashboard earns its place when it helps someone make a decision. Organizing the work around a manager’s next action made it easier to choose which metrics to lead with, which comparisons to show and where an alert needed a concrete follow-up."
          }
        ]
      }
    },
    {
      "id": "taimer",
      "title": "Taimer.ai",
      "category": "Product design",
      "year": "2023",
      "presentation": "inset-web",
      "aspectRatio": 1.7777777777777777,
      "mediaAspectRatio": 1.6,
      "image": "/assets/playground/taimer-poster.jpg?v=618f04259b5f",
      "video": "/assets/playground/taimer-loop.mp4?v=d33238e10c87",
      "poster": "/assets/playground/taimer-poster.jpg?v=618f04259b5f",
      "href": "/taimer-app/#render",
      "embed": "/taimer-app/#render",
      "tags": [
        "AI image creation",
        "Interior design",
        "Web app"
      ],
      "description": "Turn an unfinished room into a kitchen design, then refine and save it.",
      "detail": {
        "title": "Taimer.ai — from an unfinished room to a design concept",
        "linkLabel": "Try the interactive workspace",
        "facts": [
          {
            "label": "My role",
            "values": [
              "Product Designer",
              "UX · UI · Interaction design"
            ]
          },
          {
            "label": "Team",
            "values": [
              "5 people",
              "PM · Designer · Marketer · 2 engineers"
            ]
          },
          {
            "label": "Timeline",
            "values": [
              "7 months",
              "2023"
            ]
          },
          {
            "label": "Platform & tools",
            "values": [
              "Web",
              "Figma"
            ]
          }
        ],
        "steps": [
          "Upload an unfinished room",
          "Choose Kitchen + Minimal",
          "Generate four options",
          "Paint an area and refine it",
          "Save the edited concept"
        ],
        "sections": [
          {
            "title": "The problem: too much work before a client can choose",
            "body": "Interior designers need a shared direction before they invest time in a detailed render. That early stage often meant searching for references, explaining ideas and reworking images after each conversation. A vague brief or an unclear reference made the back-and-forth longer."
          },
          {
            "title": "Start with the designer’s existing workflow",
            "body": "I mapped the work from a client brief to a first proposal, a revision and a saved concept. The original project focused on independent designers and small studios. They needed quick options, control over details and a way to keep a consistent style across projects.",
            "panels": [
              {
                "title": "Make ideas easier to discuss",
                "body": "Use images to compare a direction before committing to a detailed render."
              },
              {
                "title": "Keep useful controls nearby",
                "body": "Let designers choose a style, tune its strength and adjust a specific area."
              },
              {
                "title": "Build on previous work",
                "body": "Keep chosen images, product assets and reusable style models together."
              }
            ]
          },
          {
            "title": "A reference becomes a set of options",
            "body": "The designer starts with a photo of an unfinished room, chooses a room type and style, then adds a short description to generate four alternatives. Keeping the starting photo beside the concepts makes the transformation easy to compare. Opening one option provides a larger view for checking and refining details."
          },
          {
            "title": "Paint only what should change",
            "body": "A brush can follow the shape of a cabinet, an edge or a tight corner. The designer paints over the part to change, reduces the brush size for finer details, and uses the eraser or Undo to correct the mask. In this demo, the dark island base becomes warm oak. Before and After keep the room in the same position so the local change is easy to see."
          },
          {
            "title": "Give designers control over the style",
            "body": "Brand photos bring product references, image results and generation settings into one workspace. Style strength and detail strength stay visible. Less frequent settings, such as image count and generation steps, sit under Advanced settings. Designers can explore a shared style gallery or train a model from their own reference images."
          },
          {
            "title": "Keep the work after generation",
            "body": "Saving confirms that the image is kept, then offers a direct path to My library. The chosen image appears first, with a brief Saved confirmation. Designers can return to the creation workspace with their reference, settings and generated options intact. Search and project folders help them find those concepts again later."
          },
          {
            "title": "Try the workflow",
            "body": "The English frontend follows the Alpha Launch designs, using the original images, icons and typefaces. You can upload a reference, change settings, review and refine images, save work and organize folders. Generation and training use sample results in this portfolio demo. The island-material edit uses a prepared local refinement example."
          }
        ]
      }
    },
    {
      "id": "transfer",
      "title": "Transfer",
      "category": "Interaction",
      "year": "2026",
      "image": "/assets/playground/transfer-poster.jpg?v=d74987f0fb49",
      "href": "/photo-transfer/",
      "embed": "/photo-transfer/",
      "video": "/assets/playground/transfer-loop.mp4?v=81201d0fb4e0",
      "poster": "/assets/playground/transfer-poster.jpg?v=d74987f0fb49",
      "tags": [
        "Interaction",
        "Motion",
        "Gesture"
      ],
      "description": "Drag an avatar to reshape the path as photos move between two people."
    },
    {
      "id": "signature",
      "title": "Sign to claim",
      "category": "Interaction",
      "year": "2026",
      "image": "/assets/playground/signature-poster.jpg?v=084aa4a12a4d",
      "href": "/masii-sign/",
      "embed": "/masii-sign/",
      "video": "/assets/playground/signature-loop.mp4?v=bd13e1b2dab1",
      "poster": "/assets/playground/signature-poster.jpg?v=084aa4a12a4d",
      "tags": [
        "Interaction",
        "Forms",
        "Feedback"
      ],
      "description": "Sign inside the card, verify the signature and confirm the claim."
    },
    {
      "id": "journey",
      "title": "Journey",
      "category": "Experiment",
      "year": "2026",
      "image": "/assets/playground/journey-poster.jpg?v=985b711987c0",
      "href": "/journey-globe/",
      "embed": "/journey-globe/",
      "video": "/assets/playground/journey-loop.mp4?v=408826a42b1a",
      "poster": "/assets/playground/journey-poster.jpg?v=985b711987c0",
      "tags": [
        "Experiment",
        "Maps",
        "WebGL"
      ],
      "description": "Explore places and their stories on a map or a rotating globe."
    },
    {
      "id": "toast",
      "title": "Toast",
      "category": "Component",
      "year": "2026",
      "image": "/assets/playground/toast-poster.jpg?v=e38c3405eac6",
      "href": "/toast_component/",
      "embed": "/toast_component/",
      "video": "/assets/playground/toast-loop.mp4?v=f2505f5d344a",
      "poster": "/assets/playground/toast-poster.jpg?v=e38c3405eac6",
      "tags": [
        "Component",
        "Feedback",
        "Gesture"
      ],
      "description": "Stack, expand and dismiss notifications with hover and swipe gestures."
    }
  ]
};
