window.PORTFOLIO_SHOWCASE = {latest: [
  {
    "id": "ecovacs",
    "name": "Ecovacs",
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
              "title": "What I owned",
              "body": "I led the app design from research findings through to launch.",
              "items": [
                "Set success measures and launch requirements with five teams.",
                "Turned usability findings into a first-release scope, prioritized flows and acceptance checks.",
                "Worked with robotics, ML and engineering so the controls, warnings and AI Hosting flow matched what the robot could reliably do."
              ]
            },
            {
              "title": "What users struggled with",
              "body": "I combined complaints from TikTok and shopping platforms, App Store reviews, and interviews with pet owners and first-time users. Three problems kept coming up.",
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
              "body": "Feedback shifted from “too complex” to “feels smart.” The changes showed up in three parts of the experience.",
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
              "items": [
                "Auto Mapping and AI Hosting: set up the home, start cleaning and review the result.",
                "Pet Mode: enable avoidance and understand the trade-off.",
                "YIKO Voice, Custom Cleaning and Scheduling: control cleaning by voice, room or routine."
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
          "steps": [
            "Start mapping",
            "Scan the home",
            "Review the rooms",
            "Name the floor"
          ],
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
          "steps": [
            "Enable AI",
            "Confirm",
            "Follow the clean",
            "Compare map views"
          ],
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
          "steps": [
            "Set up for pets",
            "Enable detection",
            "Review the trade-off",
            "Confirm avoidance"
          ],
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
          "steps": [
            "Open YIKO",
            "Review settings",
            "Choose a language",
            "Send feedback"
          ],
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
          "steps": [
            "Choose a room",
            "Adjust mode and power",
            "Set another room",
            "Save the routine"
          ],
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
          "steps": [
            "Choose a time",
            "Set repeat days",
            "Choose the mode",
            "Save the routine"
          ],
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
]};
