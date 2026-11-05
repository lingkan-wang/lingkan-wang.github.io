window.PORTFOLIO_SHOWCASE = {
  "latest": [
    {
      "id": "safeworld",
      "name": "Safeworld",
      "discipline": "Simulation & iOS Product Design",
      "description": "Tools for capturing human motion and testing robots in realistic scenes.",
      "slides": [
        {
          "type": "video",
          "featureGroup": "motion-capture",
          "presentation": "native-iphone",
          "aspectRatio": 1.3333333333333333,
          "label": "Motion Capture",
          "src": "/assets/safeworld/mocap/review.mp4?v=a38824ae8118",
          "poster": "/assets/safeworld/mocap/review.jpg?v=7af596900bb2",
          "detail": {
            "title": "From a phone video to a reusable movement.",
            "description": "SafeWorld needs human movements for robot simulations. This iPhone app brings recording, review and export into one short flow.",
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
                "label": "Platform",
                "values": [
                  "iPhone · SwiftUI"
                ]
              },
              {
                "label": "Status",
                "values": [
                  "Working iOS prototype"
                ]
              }
            ],
            "steps": [
              "Record or import a clip",
              "Review the take",
              "Generate motion",
              "Preview and export"
            ],
            "sections": [
              {
                "title": "Why this app exists",
                "body": "A video shows what someone did. A simulation needs movement data it can reuse. The app gives the team one place to capture that video, check it and find the result."
              },
              {
                "title": "Check the take before processing",
                "body": "The review screen keeps the video, trim range, direction and name together. Users can remove unwanted seconds and confirm what they are sending."
              },
              {
                "title": "One familiar capture flow",
                "body": "A framing guide and self-timer help users record their whole body. Photo import also supports an existing clip. Both paths lead to the same review screen."
              },
              {
                "title": "Built and tested",
                "body": "The demos show the original SwiftUI app running in the iOS Simulator. A prepared clip and offline processing fixtures make the flow repeatable."
              }
            ]
          }
        },
        {
          "type": "video",
          "featureGroup": "motion-capture",
          "presentation": "native-iphone",
          "aspectRatio": 1.3333333333333333,
          "label": "Generate Motion",
          "src": "/assets/safeworld/mocap/generate.mp4?v=0936a8ec6b73",
          "poster": "/assets/safeworld/mocap/generating.jpg?v=d1ff7e93bc76",
          "detail": {
            "title": "Start processing. Keep the result in sight.",
            "description": "Generate Motion sends the reviewed clip into the capture library, where the same item becomes ready to inspect.",
            "steps": [
              "Confirm the clip",
              "Generate Motion",
              "Watch processing",
              "Open the finished item"
            ],
            "sections": [
              {
                "title": "The problem",
                "body": "Processing takes time. A separate waiting screen makes it harder to see where the result will go."
              },
              {
                "title": "Keep the job in the library",
                "body": "The new capture appears in the Tray as soon as processing starts. A blue light field and a short status label show that work is in progress. A brief check confirms completion. The thumbnail and name stay in place."
              },
              {
                "title": "Make interruptions recoverable",
                "body": "The app stores an accepted processing job and checks it again after a restart. A failed capture has a retry path."
              },
              {
                "title": "Keep the collection easy to scan",
                "body": "Day groups, search and Motion or Scene filters help users find a take without opening every file.",
                "gallery": {
                  "images": [
                    {
                      "src": "/assets/safeworld/mocap/review.jpg",
                      "alt": "Check a take before generating its motion."
                    },
                    {
                      "src": "/assets/safeworld/mocap/library.jpg",
                      "alt": "The native capture library groups videos by day."
                    }
                  ],
                  "caption": "Review the take, then find the same capture in the library."
                }
              }
            ]
          }
        },
        {
          "type": "video",
          "featureGroup": "motion-capture",
          "presentation": "native-iphone",
          "aspectRatio": 1.3333333333333333,
          "label": "Preview & Export",
          "src": "/assets/safeworld/mocap/inspect.mp4?v=34421ecb4d32",
          "poster": "/assets/safeworld/mocap/preview.jpg?v=683ba2377cd7",
          "detail": {
            "title": "Check the movement before using it.",
            "description": "Switch between the source video and the 3D preview, then find both files in the same detail sheet.",
            "steps": [
              "Open a capture",
              "Play the original",
              "Inspect the 3D motion",
              "Find the source and motion files"
            ],
            "sections": [
              {
                "title": "A finished job still needs a check",
                "body": "A success state cannot tell users whether the movement looks right. The original clip stays beside the generated preview so they can inspect both."
              },
              {
                "title": "Keep playback controls familiar",
                "body": "Play, scrub and half-second steps help users check a short moment. The same control pattern works across the video and 3D views."
              },
              {
                "title": "Make the files easy to find",
                "body": "The detail sheet lists the original video and the Biovision Hierarchy (BVH) motion file separately. Users can share either file through the iOS share sheet.",
                "gallery": {
                  "images": [
                    {
                      "src": "/assets/safeworld/mocap/preview.jpg",
                      "alt": "A blue 3D figure plays the motion inside the native app."
                    },
                    {
                      "src": "/assets/safeworld/mocap/files.jpg",
                      "alt": "The detail sheet lists the source MP4 and generated BVH files."
                    }
                  ],
                  "caption": "Inspect the movement, then choose the file needed for the next task."
                }
              },
              {
                "title": "Connect capture to simulation",
                "body": "The app includes a publish path to the SafeWorld platform. These recordings use local sample data; they show the product flow without a live upload."
              }
            ]
          }
        },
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
        }
      ],
      "sequential": true
    },
    {
      "id": "masii",
      "name": "Masii",
      "discipline": "App Experience and Design Systems",
      "description": "A daily giving app connecting small actions, rewards and personal impact.",
      "slides": [
        {
          "label": "Daily Moves",
          "type": "video",
          "src": "/assets/masii/daily-move-alpha-iphone.mp4?v=masii-stories-20261102",
          "poster": "/assets/masii/daily-move-alpha-iphone-poster.jpg?v=masii-stories-20261102",
          "aspectRatio": 1.3333333333333333,
          "detail": {
            "title": "Daily Moves",
            "description": "From choosing a mission to recording a good deed and seeing the MAS it earns.",
            "steps": [
              "Choose a mission",
              "Record in Chat",
              "Share a photo",
              "Complete and earn MAS"
            ],
            "sections": [
              {
                "title": "The challenge",
                "body": "Good intentions still need a clear next step—and a simple way to record what happened."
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
            "steps": [
              "Choose causes",
              "Compare plans",
              "Join",
              "Enter Home"
            ],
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
            "steps": [
              "View a reward",
              "Choose MAS",
              "Adjust entries",
              "Confirm the boost"
            ],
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
            "steps": [
              "Open GoodPrint",
              "See the breakdown",
              "Explore a cause",
              "Review the records"
            ],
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
  ],
  "playground": [
    {
      "id": "varsity",
      "title": "Varsity Tutors",
      "category": "Product design",
      "year": "2025",
      "image": "/assets/varsity.png",
      "darkImage": "/assets/varsity-dark.png",
      "href": "/work/varsity-tutors-parent-dashboard/",
      "description": "A parent dashboard for understanding tutoring progress."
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
      "description": "Help guild managers understand creator performance, spot declining activity and plan a check-in while there is still time to help.",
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
      "image": "/assets/playground/taimer-poster.jpg?v=31630941f81e",
      "video": "/assets/playground/taimer-loop.mp4?v=2834d787d466",
      "poster": "/assets/playground/taimer-poster.jpg?v=31630941f81e",
      "href": "/taimer-app/#render",
      "embed": "/taimer-app/#render",
      "tags": [
        "AI image creation",
        "Interior design",
        "Web app"
      ],
      "description": "Start with an unfinished room, generate kitchen concepts, refine one area and save the design.",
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
      "description": "Photos travel between two people along a live curve. Drag an avatar to reshape the path, or hover a photo to pause it before it arrives."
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
      "description": "Sign without leaving the claim card. The pad opens in place, replays the signature during verification, then confirms the claim."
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
      "description": "Move between a flat map and a rotating globe. Routes connect each stop, and selecting a pin reveals the story behind that place."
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
      "description": "Notifications stack quietly, expand on hover and swipe away. Each message gives quick feedback while keeping the rest of the screen clear."
    }
  ]
};
