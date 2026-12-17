export type ContentBlock = { kind: "paragraph"; text: string } | { kind: "ordered" | "bullet"; items: string[] } | { kind: "table"; rows: string[][] } | { kind: "downloads" };
export type FaqItem = { question: string; answer: string };
export type FaqGroup = { title: string; items: FaqItem[] };
export type ArticleSection = { heading: string; level?: number; blocks: ContentBlock[]; faqs?: FaqItem[] };
export type ArticleDetail = { title: string; opening: ContentBlock[]; sections: ArticleSection[]; faqGroups?: FaqGroup[]; seoTitle: string; seoDescription: string; source: string };
export const longform: Record<string, ArticleDetail> = {
  "/how-it-works": {
    "title": "How The Puppy Pop Academy works",
    "opening": [
      {
        "kind": "paragraph",
        "text": "Work through short, reward-based exercises at your own pace. When a question comes up, ask LUX AI Coach. When you return for another session, your training history helps you pick up where you left off."
      },
      {
        "kind": "downloads"
      },
      {
        "kind": "paragraph",
        "text": "[Explore Academy features](/features)"
      }
    ],
    "sections": [
      {
        "heading": "From your dog’s profile to your first training session",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "**1. Tell us about your dog**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Start with your dog’s age, what they already know and the skill you’d like to work on. A goal can be as specific as “I’d like to walk to the end of our street without my dog pulling.” Your answers help shape your [personalised training recommendations](/features/personalised-training)."
          },
          {
            "kind": "ordered",
            "items": [
              "**2. Choose a lesson that fits your goal**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Open a suggested lesson or browse the [Training Library](/training). If your puppy has just come home, you might start with a toilet routine. If your adult dog gets excited as soon as you reach for the lead, a walking lesson may be more useful today."
          },
          {
            "kind": "ordered",
            "items": [
              "**3. Try the exercise together**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Choose a quiet moment and give your dog your attention. For a lead walking exercise, that might mean taking a few steps near the front door before trying it on the footpath. Keep the session short and reward the behaviour you want your dog to repeat."
          },
          {
            "kind": "ordered",
            "items": [
              "**4. Ask for help when you get stuck**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Perhaps your dog follows the exercise in the kitchen but loses interest at the garden gate. Tell [LUX AI Coach](/features/lux-ai-coach) what you tried, where you practised and what your dog did. A specific question gives LUX more context for its guidance."
          },
          {
            "kind": "ordered",
            "items": [
              "**5. Decide what to practise next**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Use [Progress Tracking](/features/progress-tracking) to look back at completed lessons. If walking to the gate still takes concentration, repeat that exercise. When it feels familiar, choose the next skill. Your dog’s pace can guide that decision."
          }
        ]
      },
      {
        "heading": "What would you like to work on first?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "The Academy has lessons for puppies learning their first routines and adult dogs revisiting everyday skills. Start with a moment that already happens in your day."
          },
          {
            "kind": "table",
            "rows": [
              [
                "If you’d like to…",
                "Start here"
              ],
              [
                "Help a new puppy settle into life at home",
                "[Puppy Training](/training/puppy-training)"
              ],
              [
                "Practise coming back when called",
                "[Recall Training](/training/recall)"
              ],
              [
                "Build a consistent routine for toilet breaks",
                "[Toilet Training](/training/toilet-training)"
              ],
              [
                "Help your dog feel comfortable in their crate",
                "[Crate Training](/training/crate-training)"
              ],
              [
                "Enjoy a calmer walk on a loose lead",
                "[Lead Walking](/training/lead-walking)"
              ],
              [
                "Introduce short periods of time apart",
                "[Alone Time](/training/alone-time)"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Choose the right tool for your training session",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**For a question about your dog, ask LUX**"
          },
          {
            "kind": "paragraph",
            "text": "“My puppy comes when I call from a few steps away, but gets distracted across the garden. What should I practise next?” You can bring that question to [LUX AI Coach](/features/lux-ai-coach) while the details are fresh. Where supported, add an image or video to give your question more context."
          },
          {
            "kind": "paragraph",
            "text": "**For guidance during practice, use Train With Camera**"
          },
          {
            "kind": "paragraph",
            "text": "Open [Train With Camera](/features/train-with-camera) when you want to use your phone’s camera as part of the exercise. Position your phone so you and your dog are in view, then follow the instructions on screen."
          },
          {
            "kind": "paragraph",
            "text": "**For feedback after practice, use Video Analysis**"
          },
          {
            "kind": "paragraph",
            "text": "If you’ve already recorded an exercise, [Video Analysis](/features/video-analysis) lets you submit supported footage and review guidance from that session. It’s a way to revisit the moment you had a question about before you try the exercise again."
          },
          {
            "kind": "paragraph",
            "text": "**Build everyday habits with reward-based training**"
          },
          {
            "kind": "paragraph",
            "text": "A useful training opportunity might last only a moment. Your dog looks back at you on a walk, settles while you prepare dinner or comes when you call from the garden. Offering a reward your dog enjoys helps them learn which behaviour to repeat."
          },
          {
            "kind": "paragraph",
            "text": "The Academy uses reward-based training. To learn more about the approach, read [RSPCA Australia’s explanation of reward-based dog training](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-is-reward-based-dog-training-and-why-does-the-rspca-support-it) or the [American Veterinary Society of Animal Behavior’s guidance on reward-based methods](https://avsab.org/what-are-reward-based-training-methods-for-dogs-and-cats/). Both organisations recommend reward-based methods."
          },
          {
            "kind": "paragraph",
            "text": "**See how far you’ve come together**"
          },
          {
            "kind": "paragraph",
            "text": "A few weeks ago, getting the lead on might have taken all your attention. Today, you might be working on the walk itself. Looking back through your training history can help you notice that change."
          },
          {
            "kind": "paragraph",
            "text": "Revisit an earlier lesson whenever it would help. Where available, achievements mark milestones and recommendations suggest another skill to try."
          },
          {
            "kind": "paragraph",
            "text": "**What’s included with Puppy Pop Premium?**"
          },
          {
            "kind": "paragraph",
            "text": "Puppy Pop Premium offers additional training content and tools. If you’re interested in expanded LUX coaching, camera-assisted practice or video analysis, check the current plan to see which features are available for your device. Prices and introductory offers can vary by country and app store."
          },
          {
            "kind": "paragraph",
            "text": "[Explore Puppy Pop Premium](/premium) · [Read subscription information](/subscription-information)"
          }
        ]
      },
      {
        "heading": "Frequently asked questions",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Can I use The Puppy Pop Academy with an adult or rescue dog?**"
          },
          {
            "kind": "paragraph",
            "text": "Yes. You can start with a skill that matters to your dog now, whether that’s recall, lead walking or settling into a new routine. Choose a starting point that fits what your dog already knows."
          },
          {
            "kind": "paragraph",
            "text": "**Do I need to film every training session?**"
          },
          {
            "kind": "paragraph",
            "text": "No. You can read a lesson, put your phone down and practise together. Use the camera tools when you want guidance during an exercise or would like to review a recording afterwards."
          },
          {
            "kind": "paragraph",
            "text": "**What if my dog needs to repeat a lesson?**"
          },
          {
            "kind": "paragraph",
            "text": "You can return to the same exercise. If your dog comes when called indoors but finds the garden distracting, revisit the familiar setting and ask LUX about the next step."
          },
          {
            "kind": "paragraph",
            "text": "**When should I seek professional help?**"
          },
          {
            "kind": "paragraph",
            "text": "The Academy supports everyday training. For serious aggression, severe anxiety, sudden behaviour changes or signs of illness, speak with your vet. They can assess your dog and advise whether a veterinary behaviourist or another qualified professional can help."
          },
          {
            "kind": "paragraph",
            "text": "**Where can I get help with the app?**"
          },
          {
            "kind": "paragraph",
            "text": "Browse the [Academy FAQs](/faqs) for common questions. If you need help with your account or the app, **Academy contact channel pending**."
          },
          {
            "kind": "paragraph",
            "text": "**What will you and your dog practise first?**"
          },
          {
            "kind": "paragraph",
            "text": "Start with one thing that would make tomorrow easier. Download The Puppy Pop Academy, introduce us to your dog and choose a lesson for your next quiet moment together."
          },
          {
            "kind": "downloads"
          }
        ],
        "faqs": []
      },
      {
        "heading": "Train Smarter. Bond Deeper.",
        "level": 2,
        "blocks": []
      }
    ],
    "seoTitle": "How The Puppy Pop Academy Works | Personalised AI Dog Training",
    "seoDescription": "See how The Puppy Pop Academy tailors dog training to your goals. Choose reward-based lessons, ask LUX AI Coach for help and track your dog’s progress.",
    "source": "HOW IT WORKS.docx"
  },
  "/features/personalised-training": {
    "title": "Personalised dog training for your dog’s everyday life",
    "opening": [
      {
        "kind": "paragraph",
        "text": "The Puppy Pop Academy helps you choose what to practise. Tell the app about your dog’s age, training experience and goals, and it uses those details to suggest relevant lessons. You can start with one skill that would make a difference to your day, then build on it as your dog learns."
      },
      {
        "kind": "downloads"
      }
    ],
    "sections": [
      {
        "heading": "What makes the training personal?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Two owners might both choose “better walks” as their goal and need quite different starting points. A puppy who has only worn a lead indoors is learning what the lead feels like. An adult dog who walks calmly until another dog appears already has some of the basics. The goal sounds similar, but the useful first exercise is different."
          },
          {
            "kind": "paragraph",
            "text": "The Academy takes three things into account when suggesting where to begin."
          },
          {
            "kind": "bullet",
            "items": [
              "**Your dog’s age.** A young puppy settling into a home may need help with daily routines. An older dog may be ready to revisit a familiar skill in a more distracting setting.",
              "**What your dog already knows.** Think about where a skill works today. Coming when called across the kitchen is a useful starting point, even if recall in the garden is still a work in progress.",
              "**What you want to change.** “I’d like my dog to walk beside me from the front door to the gate” gives you a clearer goal than “I’d like my dog to behave better”."
            ]
          },
          {
            "kind": "paragraph",
            "text": "Your recommendations give you a place to start. You can also explore the [Training Library](/training) and choose a lesson yourself."
          }
        ]
      },
      {
        "heading": "What a personalised training goal looks like",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Imagine you’ve recently adopted an adult dog. At home, they turn towards you when you say their name. Outside, they’re so interested in the footpath that you can barely get their attention. Your goal is a calmer morning walk."
          },
          {
            "kind": "paragraph",
            "text": "A useful starting point might be a short [lead walking exercise](/training/lead-walking) near your front door. You have one thing to practise and one thing to look for. Can your dog take a few steps with you while the lead stays loose?"
          },
          {
            "kind": "paragraph",
            "text": "The next time you practise, you can use what happened to decide where to begin. If the doorway was already a challenge, stay with that exercise. If those first few steps felt comfortable, try them a little further along the path. Personalised training gives you room to spend time on the part your dog finds difficult."
          }
        ]
      },
      {
        "heading": "Choose a goal that fits your dog",
        "level": 2,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "What you’d like to work on",
                "A place to start"
              ],
              [
                "“We’ve brought our puppy home. What should we practise first?”",
                "[Puppy training foundations](/training/puppy-training)"
              ],
              [
                "“I’d like a toilet routine we can follow each morning.”",
                "[Toilet training](/training/toilet-training)"
              ],
              [
                "“I’d like my dog to feel comfortable spending time in their crate.”",
                "[Crate training](/training/crate-training)"
              ],
              [
                "“My dog comes when called indoors. I’d like to practise in the garden.”",
                "[Recall training](/training/recall)"
              ],
              [
                "“I’d like our walks to feel calmer from the moment we leave home.”",
                "[Loose lead walking](/training/lead-walking)"
              ],
              [
                "“I’d like to introduce short periods of time apart.”",
                "[Alone-time training](/training/alone-time)"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Make the lesson part of a routine you already have",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose a moment you can repeat. If you’re working on walking together, practise when you first clip on the lead. If your goal is recall, choose a quiet moment in the garden when your dog is nearby. A familiar setting makes it easier to notice what changes from one session to the next."
          },
          {
            "kind": "paragraph",
            "text": "The Academy uses reward-based training. A reward can be a small treat, a favourite toy or praise your dog enjoys. RSPCA Australia explains how timing the reward helps a dog connect an action with its outcome in its [guide to reward-based dog training](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-is-reward-based-dog-training-and-why-does-the-rspca-support-it)."
          },
          {
            "kind": "paragraph",
            "text": "**When a lesson raises a question**"
          },
          {
            "kind": "paragraph",
            "text": "Sometimes you know which skill to work on, but one part of the exercise leaves you unsure. That’s a good time to ask [LUX AI Coach](/features/lux-ai-coach). Describe what you tried and how your dog responded. For example, “My puppy follows me for three steps on a loose lead, then rushes ahead when I reach for a treat. What could I try next?”"
          },
          {
            "kind": "paragraph",
            "text": "If you’d like camera-assisted guidance while you practise, explore [Train With Camera](/features/train-with-camera). If you already have a recording of the exercise, [Video Analysis](/features/video-analysis) lets you review supported footage afterwards. Check [Puppy Pop Premium](/premium) for the tools available with your plan."
          },
          {
            "kind": "paragraph",
            "text": "**Know what to **practise** next time**"
          },
          {
            "kind": "paragraph",
            "text": "A completed lesson tells you what you’ve covered. Your next session tells you how comfortable your dog feels with it. Both are useful when deciding what to do next."
          },
          {
            "kind": "paragraph",
            "text": "With [Progress Tracking](/features/progress-tracking), you can look back at your available training history and revisit earlier lessons. You might spend several sessions on recall, switch to lead walking for a few days and return to recall later. Your starting goal gives you direction without locking you into a fixed pace."
          }
        ]
      },
      {
        "heading": "Personalised dog training FAQs",
        "level": 2,
        "blocks": [],
        "faqs": [
          {
            "question": "What information do I need to get started?",
            "answer": "Start with your dog’s age, their training experience and one goal you’d like to work on. Everyday observations are enough. “She comes when I call her in the kitchen, but rarely in the garden” is a useful description even if you don’t know which lesson to choose."
          },
          {
            "question": "Can I use personalised training with a rescue dog if I don’t know their history?",
            "answer": "Yes. Start with what you’ve observed since your dog came home. Notice which routines feel familiar, where your dog seems comfortable and which everyday skill you’d like to practise together."
          },
          {
            "question": "Can I choose my own lesson?",
            "answer": "Yes. You can follow a suggested lesson or browse the [Training Library](/training). If a new priority comes up, such as helping your puppy settle into a crate, you can choose a lesson that fits that need."
          },
          {
            "question": "How is Personalised Training different from LUX AI Coach?",
            "answer": "Personalised Training helps answer **“Which lesson should I work on?”** LUX helps with questions that arise as you practise, such as **“What could I try if my dog loses focus halfway through?”** You can use the two features together or start with the one that fits your question."
          },
          {
            "question": "Can I repeat a lesson my dog has already completed?",
            "answer": "Yes. Return to a lesson whenever it would be useful. A skill your dog performs comfortably at home may deserve more practice in a different setting."
          },
          {
            "question": "What if my dog already knows some skills?",
            "answer": "Skills your dog already knows aren't taught again from scratch. The plan starts further along and spends your time on what still needs work."
          },
          {
            "question": "Can I get a personalised plan for an older or rescue dog?",
            "answer": "Yes. Plans for adult and rescue dogs often start with confidence building, alone-time training and revisiting the basics, at a pace that suits your dog."
          },
          {
            "question": "How long does it take to see results?",
            "answer": "It depends on your dog, the skill and how consistently you practise. Short, regular sessions usually work better than occasional long ones, and [progress tracking](/features/progress-tracking) helps you spot the small wins along the way."
          },
          {
            "question": "Is the personalised plan free?",
            "answer": "Full personalised training plans are part of [Puppy Pop Premium](/premium). Plans, prices and offers vary by platform, country and eligibility."
          }
        ]
      },
      {
        "heading": "What would make tomorrow easier for you and your dog?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose one moment that matters to you. Introduce your dog to The Puppy Pop Academy and find a lesson to try the next time that moment comes around."
          },
          {
            "kind": "downloads"
          },
          {
            "kind": "paragraph",
            "text": "[See how The Puppy Pop Academy works](/how-it-works)"
          }
        ]
      }
    ],
    "seoTitle": "Personalised Dog Training Plans | The Puppy Pop Academy",
    "seoDescription": "Find dog training lessons that fit your dog’s age, experience and goals. Build everyday skills with personalised, reward-based guidance from The Puppy Pop Academy.",
    "source": "Features/Personalised Training.docx"
  },
  "/features/lux-ai-coach": {
    "title": "LUX AI Coach for everyday dog training questions",
    "opening": [
      {
        "kind": "paragraph",
        "text": "Tell LUX what you were practising, what your dog did and which part left you unsure. You can ask for a simpler explanation of a lesson, help breaking an exercise into smaller steps or an idea to try next time."
      },
      {
        "kind": "downloads"
      }
    ],
    "sections": [
      {
        "heading": "How to ask LUX about a training session",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "You don’t need to know the training term for what happened. Describe the moment as you saw it. A useful question usually includes three things."
          },
          {
            "kind": "ordered",
            "items": [
              "**What you wanted your dog to do.** “I wanted my puppy to settle on their mat while I made dinner.”",
              "**What actually happened.** “They went to the mat for a treat, then followed me as soon as I turned towards the bench.”",
              "**What you’d like help with.** “What’s one small step we could practise before I try this while cooking?”"
            ]
          },
          {
            "kind": "paragraph",
            "text": "That last detail gives your question a clear focus. You might want help with reward timing, a quieter place to practise or a way to tell when your dog is ready for the next step."
          }
        ]
      },
      {
        "heading": "What can I ask LUX AI Coach?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Start with something you’ve noticed during your own day. These are examples of questions you could ask as you work through the Academy’s lessons."
          },
          {
            "kind": "table",
            "rows": [
              [
                "If you’re working on…",
                "Try asking LUX…"
              ],
              [
                "[Puppy training](/training/puppy-training)",
                "“My puppy follows the treat into a sit. When should I give it to them?”"
              ],
              [
                "[Recall](/training/recall)",
                "“My dog comes when I call from the kitchen but keeps sniffing when I call in the garden. Where should we practise next?”"
              ],
              [
                "[Lead walking](/training/lead-walking)",
                "“We can walk a few steps on a loose lead in the driveway. What’s a small next step before we try the footpath?”"
              ],
              [
                "[Toilet training](/training/toilet-training)",
                "“Our morning toilet routine goes well, but I miss the timing after afternoon naps. How could I make that part of the day more consistent?”"
              ],
              [
                "[Crate training](/training/crate-training)",
                "“My puppy is comfortable taking a treat at the crate entrance. What could I practise next with the door open?”"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Use a follow-up question to make the guidance useful",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Suppose you’ve been practising loose lead walking in the driveway. You ask LUX how to take the exercise onto the footpath. When you think back over the walk, you realise your dog was comfortable until a neighbour opened their gate. That detail is worth adding."
          },
          {
            "kind": "paragraph",
            "text": "You could ask, “We managed six loose-lead steps before the gate opened. How could I make the next session easier when there’s movement nearby?”"
          },
          {
            "kind": "paragraph",
            "text": "If you’re still unsure what to do, ask for **one thing to **practise** or **one **behaviour** to look for**. A question like “What would tell me this step is easy enough for my dog?” can give you something concrete to watch for when you put the phone down."
          }
        ]
      },
      {
        "heading": "When a photo or training clip would help",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Some questions are easy to explain in words. For others, a visual detail matters. If you’re asking about practising on a mat, for example, a photo can show how close the mat is to a busy doorway. Where your version of the app supports visual input, you can add that context to your question."
          },
          {
            "kind": "paragraph",
            "text": "The Academy also has two dedicated camera features. Choose one based on when you want help."
          },
          {
            "kind": "bullet",
            "items": [
              "**During the exercise:** Use [Train With Camera](/features/train-with-camera) for camera-assisted practice.",
              "**After the exercise:** Use [Video Analysis](/features/video-analysis) to review supported training footage and revisit a particular moment."
            ]
          }
        ]
      },
      {
        "heading": "How LUX fits into your dog’s training plan",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "[Personalised Training](/features/personalised-training) helps you choose a lesson based on your dog’s age, experience and goals. LUX helps with the questions that come up when you try that lesson with your own dog."
          },
          {
            "kind": "paragraph",
            "text": "For example, you might choose a recall lesson, practise it in the garden and ask LUX about the moment your dog became distracted. When you return to the [Training Library](/training), you can repeat the exercise with that question in mind. Your available [training history](/features/progress-tracking) helps you find your place again."
          }
        ]
      },
      {
        "heading": "LUX Works Alongside Your Training Plan",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Your [personalised training plan](/features/personalised-training) gives your training structure. LUX handles the moments in between: the question that comes up mid-walk, or the lesson that just isn't clicking. Use it when you're stuck, then get back to your plan."
          },
          {
            "kind": "paragraph",
            "text": "For feedback while you practise, use [Train With Camera](/features/train-with-camera). To look back over a whole session, upload it to [Video Analysis](/features/video-analysis). Together, they make The Puppy Pop Academy a complete AI dog training app."
          }
        ]
      },
      {
        "heading": "What LUX Is, and What It Isn't",
        "level": 2,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "LUX is",
                "LUX isn't"
              ],
              [
                "A coach for everyday training and behaviour questions",
                "A vet, or a substitute for veterinary advice"
              ],
              [
                "Reward-based in every answer",
                "An emergency service"
              ],
              [
                "There whenever a question comes up",
                "A replacement for a qualified trainer or behaviourist when problems are serious"
              ]
            ]
          },
          {
            "kind": "paragraph",
            "text": "LUX suggests reward-based methods only. That's the approach recommended by the [American Veterinary Society of Animal Behavior](https://avsab.org/resources/position-statements/) for all dog training."
          }
        ]
      },
      {
        "heading": "Frequently asked questions - LUX AI Coach",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Can I ask LUX a question without uploading a photo or video?**"
          },
          {
            "kind": "paragraph",
            "text": "Yes. Start with a written question. Include where you practised, what you asked your dog to do and how they responded. That’s enough to begin a conversation about an everyday training exercise."
          },
          {
            "kind": "paragraph",
            "text": "**Is LUX suitable for adult dogs as well as puppies?**"
          },
          {
            "kind": "paragraph",
            "text": "Yes. You can ask about skills at different stages of your dog’s life. An adult dog settling into a new home, for example, may already know how to sit but need practice settling while visitors arrive. Describe what your dog can comfortably do today."
          },
          {
            "kind": "paragraph",
            "text": "**Can LUX tell me why my dog’s **behaviour** has suddenly changed?**"
          },
          {
            "kind": "paragraph",
            "text": "LUX offers educational guidance for everyday training. A sudden change in behaviour, signs of pain, severe anxiety or aggression calls for individual assessment. Get in touch with your vet, who can advise you on the appropriate support for your dog."
          },
          {
            "kind": "paragraph",
            "text": "**Is LUX AI Coach included with Puppy Pop Premium?**"
          },
          {
            "kind": "paragraph",
            "text": "Coaching access and supported inputs can vary by plan and app version. Check the current [Puppy Pop Premium features](/premium) and [subscription information](/subscription-information) to see what’s included before subscribing."
          },
          {
            "kind": "paragraph",
            "text": "**What’s the one training question you’d like to ask?**"
          },
          {
            "kind": "paragraph",
            "text": "Think back to your last session. Was there a moment when you wondered whether to reward, repeat the exercise or try something easier? Open LUX in The Puppy Pop Academy and start with that moment, in your own words."
          },
          {
            "kind": "paragraph",
            "text": "**What should I do in an emergency?**"
          },
          {
            "kind": "paragraph",
            "text": "Contact your vet or an emergency vet clinic straight away. Don't wait for an answer from an app if your dog is injured, unwell or has eaten something toxic."
          },
          {
            "kind": "paragraph",
            "text": "**Are my questions, photos and videos private?**"
          },
          {
            "kind": "paragraph",
            "text": "Everything you share with LUX is handled under our **Privacy Policy publication details pending**."
          },
          {
            "kind": "paragraph",
            "text": "**Is LUX free?**"
          },
          {
            "kind": "paragraph",
            "text": "Expanded LUX coaching is part of [Puppy Pop Premium](/premium). Plans, prices and offers vary by platform, country and eligibility."
          },
          {
            "kind": "paragraph",
            "text": "**Why is it called LUX?**"
          },
          {
            "kind": "paragraph",
            "text": "[Meet Lux](/meet-lux) to find out the story behind the name."
          }
        ],
        "faqs": []
      },
      {
        "heading": "[Download on the App Store](/go/app-store) · [Get it on Google Play](/go/google-play)",
        "level": 3,
        "blocks": []
      }
    ],
    "seoTitle": "LUX AI Coach for Dog Training | The Puppy Pop Academy",
    "seoDescription": "Ask LUX AI Coach about puppy routines, recall and lead walking. Describe what happened during practice and get ideas for your next dog training session.",
    "source": "Features/LUX AI Coach.docx"
  },
  "/features/train-with-camera": {
    "title": "Train With Camera: Real-Time Feedback While You Train Your Dog",
    "opening": [
      {
        "kind": "paragraph",
        "text": "It's a bit like having a coach beside you every time you practise. All you need is your phone and a pocket full of treats."
      },
      {
        "kind": "paragraph",
        "text": "**Real-time feedback · Just your phone · Reward-based**"
      }
    ],
    "sections": [
      {
        "heading": "How to use Train With Camera",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "**1. Choose one skill to **practise**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Start with a small part of an exercise you can repeat in the space you have. That might be a few steps on a loose lead or calling your dog from one side of the room to the other. If you’re deciding where to begin, explore the [Training Library](/training) or use [Personalised Training](/features/personalised-training) to find a lesson that fits your dog’s experience and goals."
          },
          {
            "kind": "ordered",
            "items": [
              "**2. Set up your phone before you bring your dog over**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Open Train With Camera and rest your phone on a stable surface. Check the view from the spot where you’ll actually practise. For a small puppy, make sure the floor and your hands are visible together. For a walking exercise, leave enough room in the frame for the last few steps as well as the first."
          },
          {
            "kind": "paragraph",
            "text": "A quick setup check is to walk through the movement once on your own. If you leave the frame halfway through, adjust the phone now so you can concentrate on your dog once you begin."
          },
          {
            "kind": "ordered",
            "items": [
              "**3. Follow the exercise and watch your dog’s response**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Read the on-screen instructions, have a reward within reach and try the exercise. If you need another look at the screen, pause between attempts. That gives you time to reward your dog when the behaviour happens."
          },
          {
            "kind": "paragraph",
            "text": "Keep the goal small enough that you can tell what happened. “We took three steps together while the lead stayed loose” gives you a clearer picture of the session than “We practised walking”."
          }
        ]
      },
      {
        "heading": "What a camera-assisted training session can look like",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Loose** lead walking in the driveway**"
          },
          {
            "kind": "paragraph",
            "text": "Suppose your dog walks comfortably beside you indoors but rushes ahead on the way to the gate. Choose a short stretch of driveway and place the phone to one side. Check that the view includes you, your dog and the lead across those few steps."
          },
          {
            "kind": "paragraph",
            "text": "As you practise, pay attention to **when the lead first tightens**. Does your dog move ahead as soon as you set off, or only when you get close to the gate? That observation gives you a specific part of the walk to work on next. [Explore lead walking lessons](/training/lead-walking)."
          },
          {
            "kind": "paragraph",
            "text": "**Recall across a quiet room**"
          },
          {
            "kind": "paragraph",
            "text": "For a short recall exercise, position the phone so your dog’s starting point and your finishing position are both in view. Have the reward ready before you call. Once your dog reaches you, you can reward them straight away without reaching for your phone."
          },
          {
            "kind": "paragraph",
            "text": "If your dog responds comfortably at that distance, you have a familiar exercise to return to. If they get distracted, make the next attempt easier by starting closer together. [Explore recall training](/training/recall)."
          },
          {
            "kind": "paragraph",
            "text": "**Keep the reward at the **centre** of practice**"
          },
          {
            "kind": "paragraph",
            "text": "The camera is there to support the exercise. Your dog learns from what happens when they try it. If you’re practising a sit, for example, have the reward ready so you can offer it as your dog sits. Waiting until they stand up again makes the timing less clear."
          },
          {
            "kind": "paragraph",
            "text": "Choose something your dog enjoys, such as a small treat, a favourite toy or praise. For more on choosing and timing rewards, read [RSPCA Australia’s guide to reward-based dog training](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-is-reward-based-dog-training-and-why-does-the-rspca-support-it). [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-is-reward-based-dog-training-and-why-does-the-rspca-support-it)"
          }
        ]
      },
      {
        "heading": "Train With Camera or Video Analysis?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Use Train **With** Camera when you’re about to **practise**. Use Video Analysis when you already have a clip you want to review.** If you can describe what happened and have a specific question, you can also ask LUX directly."
          },
          {
            "kind": "table",
            "rows": [
              [
                "What you want to do",
                "Which feature to use"
              ],
              [
                "Set up your phone and use the camera during an exercise",
                "Train With Camera"
              ],
              [
                "Look back at a particular moment in supported training footage",
                "[Video Analysis](/features/video-analysis)"
              ],
              [
                "Ask a question such as “Why does the lead tighten when I reach for the treat?”",
                "[LUX AI Coach](/features/lux-ai-coach)"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Privacy and safety",
        "level": 2,
        "blocks": []
      },
      {
        "heading": "Your Camera, Your Control",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Train With Camera only uses your camera during a session you start. You can turn camera access on or off for The Puppy Pop Academy at any time in your phone's settings: [iPhone](https://support.apple.com/guide/iphone/iph168c4bbd5/ios) · [Android](https://support.google.com/android/answer/9431959)."
          },
          {
            "kind": "paragraph",
            "text": "How session footage is handled is set out in our **Privacy Policy publication details pending**."
          }
        ]
      },
      {
        "heading": "Safety tips",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Place your phone where a curious puppy can't knock it over or chew it. Train on a non-slip surface, and keep sessions short so your dog stays keen."
          }
        ]
      },
      {
        "heading": "H2 – Puppy Pop Premium",
        "level": 2,
        "blocks": []
      },
      {
        "heading": "Train With Camera Is Part of Puppy Pop Premium",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Puppy Pop Premium includes Train With Camera, along with personalised training plans, expanded LUX coaching, training video analysis and progress tracking."
          },
          {
            "kind": "paragraph",
            "text": "**Small print:** Plans, prices and introductory offers vary by platform, country and eligibility. [Subscription information](/subscription-information)"
          }
        ]
      },
      {
        "heading": "Frequently asked questions",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Do I need someone else to hold the phone?**"
          },
          {
            "kind": "paragraph",
            "text": "You can set up the phone on a stable surface and practise with both hands free. Check the framing before you start, particularly if you’ll be moving across the room. If your dog keeps investigating the phone, place it farther from the practice area."
          },
          {
            "kind": "paragraph",
            "text": "**Can I use Train **With** Camera with a puppy?**"
          },
          {
            "kind": "paragraph",
            "text": "Yes. Choose a simple exercise that suits your puppy’s experience. A small movement, such as turning towards you or following you for a couple of steps, is easier to practise in a limited space. The [puppy training lessons](/training/puppy-training) offer a place to start."
          },
          {
            "kind": "paragraph",
            "text": "**Do I need to use the camera for every Academy lesson?**"
          },
          {
            "kind": "paragraph",
            "text": "No. You can read a lesson, put your phone down and practise on your own. Open Train With Camera when you want camera-assisted practice. For an overview of how lessons, coaching and progress tracking fit together, visit [How It Works](/how-it-works)."
          },
          {
            "kind": "paragraph",
            "text": "**Where can I check camera access and privacy details?**"
          },
          {
            "kind": "paragraph",
            "text": "Feature access can vary by plan, device and app version. Check [Puppy Pop Premium](/premium) for current inclusions. Before using a camera feature, you can also read the Academy’s **Privacy Policy publication details pending** or **Academy contact channel pending** with a question about your account."
          },
          {
            "kind": "paragraph",
            "text": "**Try Train **With** Camera with your dog**"
          },
          {
            "kind": "paragraph",
            "text": "Choose one moment from your daily routine, such as those first few steps towards the gate. Set up your phone, have your dog’s favourite reward ready and open Train With Camera in The Puppy Pop Academy."
          },
          {
            "kind": "downloads"
          }
        ],
        "faqs": []
      }
    ],
    "seoTitle": "Real-Time Dog Training Feedback | The Puppy Pop Academy",
    "seoDescription": "Prop up your phone and train. Train With Camera detects your commands, coaches your reward timing and scores your dog's focus, in real time.",
    "source": "Features/Train With Camera.docx"
  },
  "/features/video-analysis": {
    "title": "Why Watching Your Training Back Helps",
    "opening": [
      {
        "kind": "paragraph",
        "text": "Those small things add up. In a [University of Waikato study](https://researchcommons.waikato.ac.nz/server/api/core/bitstreams/9f40c36a-c2ee-4313-8806-d361143b03b0/content) that filmed owners at dog training clubs, dogs didn't respond to 44% of their owners' commands. The researcher also found that delayed rewards are common in everyday training."
      },
      {
        "kind": "paragraph",
        "text": "Dogs communicate in quick, subtle ways too. [Dogs Trust](https://www.dogstrust.org.uk/help-advice/behaviour/signs-your-dog-may-be-stressed) notes that many body language signals happen fast and are easy to miss. On video, you can replay the moment, and Video Analysis points out what to change. New to reading your dog? Start with [RSPCA Australia's guide to dog body language](https://kb.rspca.org.au/knowledge-base/what-does-my-dogs-body-language-mean/)."
      }
    ],
    "sections": [
      {
        "heading": "How to use Video Analysis",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "**1. Choose a clip that shows the whole attempt**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "A useful clip begins just before you give the cue and continues until after your dog responds. If your question is about reward timing, keep your hands and your dog in view. If it’s about walking, include the lead and leave enough room in the frame to see a few steps."
          },
          {
            "kind": "paragraph",
            "text": "Choose an ordinary attempt, even if the exercise went differently from what you expected. The moment that puzzled you is often the one worth reviewing."
          },
          {
            "kind": "ordered",
            "items": [
              "**2. Submit your training video in the app**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Open **Video Analysis** and follow the instructions to submit supported footage. As you choose your clip, think about what you want to understand. A question such as “When did my dog first move off the mat?” gives you a clear point to look for when you review the guidance."
          },
          {
            "kind": "ordered",
            "items": [
              "**3. Review the feedback and choose one thing to try**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Read the guidance with the exercise fresh in your mind, then watch your clip again. Look at what happens immediately before and after the moment you’re interested in. Pick one adjustment to try so you can tell what difference it makes the next time you practise."
          },
          {
            "kind": "paragraph",
            "text": "**An example of reviewing reward timing**"
          },
          {
            "kind": "paragraph",
            "text": "Imagine you’re teaching your puppy to settle on a mat while you make a cup of tea. Your puppy steps onto the mat, you reach towards the kitchen bench for a treat and they follow you. By the time you offer the reward, all four paws are back on the floor."
          },
          {
            "kind": "paragraph",
            "text": "The question you started with might be “Why won’t my puppy stay on the mat?” The clip gives you a more precise one: “Where was my puppy when I delivered the reward?” For the next attempt, you could have the treat ready and reward your puppy while they’re still on the mat."
          },
          {
            "kind": "paragraph",
            "text": "That’s a practical reason to review a session. A few seconds of footage can turn a broad training goal into one change you can actually practise. For more on the connection between a behaviour and its reward, read [RSPCA Australia’s guide to reward-based dog training](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-is-reward-based-dog-training-and-why-does-the-rspca-support-it)."
          }
        ]
      },
      {
        "heading": "What makes a dog training video useful?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "What belongs in the frame depends on the question you’re asking. For a first review, choose a clip of one familiar exercise."
          },
          {
            "kind": "table",
            "rows": [
              [
                "Training goal",
                "What to include in the clip",
                "A question to guide your review"
              ],
              [
                "[Loose lead walking](/training/lead-walking)",
                "You, your dog and the lead as you take the first few steps",
                "Is the lead already tight when we set off, or does it tighten further along?"
              ],
              [
                "[Recall training](/training/recall)",
                "Your dog’s starting point, your cue and what happens when they reach you",
                "Does my dog turn towards me on the first call? What do I do when they arrive?"
              ],
              [
                "[Puppy training](/training/puppy-training)",
                "Your puppy, your cueing hand and the moment you deliver the reward",
                "Is my puppy still sitting when I give the treat?"
              ]
            ]
          }
        ]
      },
      {
        "heading": "What to Film: Ideas for Your First Clips",
        "level": 2,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "Situation",
                "What the feedback can help with",
                "Training guide"
              ],
              [
                "Walking on the lead down your street",
                "When the pulling starts, and where your reward lands",
                "[Lead walking](/training/lead-walking)"
              ],
              [
                "Recall in the backyard or park",
                "How quickly your dog turns and comes, and what you do as they arrive",
                "[Recall training](/training/recall)"
              ],
              [
                "Settling in the crate",
                "How your dog goes in and settles, and what happens when you step away",
                "[Crate training](/training/crate-training)"
              ],
              [
                "Sit, down and stay",
                "Whether you give the cue once, and how quickly the reward follows",
                "[Puppy training](/training/puppy-training)"
              ],
              [
                "Toilet trips outside",
                "Whether your reward comes straight after your puppy goes",
                "[Toilet training](/training/toilet-training)"
              ]
            ]
          }
        ]
      },
      {
        "heading": "When to Use Video Analysis, Train With Camera or LUX",
        "level": 2,
        "blocks": [
          {
            "kind": "bullet",
            "items": [
              "**Use Video Analysis** when the moment has already happened: a walk, a trip to the park, or a session you want to look at properly.",
              "**Use **[Train With Camera](/features/train-with-camera) when you're about to practise a lesson and want feedback as you go.",
              "**Use **[LUX AI Coach](/features/lux-ai-coach) when you have a question and want an answer now."
            ]
          },
          {
            "kind": "paragraph",
            "text": "They work best together. Practise with Train With Camera, review tricky moments with Video Analysis, and ask LUX when you're stuck. Your [personalised training plan](/features/personalised-training) ties it all together, and [progress tracking](/features/progress-tracking) shows how far you've come."
          }
        ]
      },
      {
        "heading": "Your Videos, Your Control",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "You choose which clips to upload. How uploaded videos are stored and used is explained in our **Privacy Policy publication details pending**, and you can ask us to **Account and Data Deletion details pending** at any time."
          },
          {
            "kind": "paragraph",
            "text": "The app asks for access to your photos and videos so you can pick a clip. You can change that access at any time in your phone's settings: [iPhone](https://support.apple.com/guide/iphone/iph251e92810/ios) · [Android](https://support.google.com/android/answer/9431959)."
          }
        ]
      },
      {
        "heading": "What Video Analysis Can't Do",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Video Analysis is a learning tool for everyday training, not a diagnosis. For aggression, severe anxiety, sudden changes in behaviour or health concerns, speak to your vet, a veterinary behaviourist or a qualified dog trainer."
          },
          {
            "kind": "paragraph",
            "text": "Keep your clips, though. Footage of what's happening at home can help a professional understand the problem faster."
          }
        ]
      },
      {
        "heading": "Video Analysis Is Part of Puppy Pop Premium",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Puppy Pop Premium includes training video analysis, along with personalised training plans, expanded LUX coaching, Train With Camera and progress tracking."
          }
        ]
      },
      {
        "heading": "Frequently asked questions",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Can I use a dog training video I’ve already recorded?**"
          },
          {
            "kind": "paragraph",
            "text": "Yes. Choose an existing clip that meets the upload requirements shown in the app. Before submitting it, check that the behaviour you want to review is visible from beginning to end."
          },
          {
            "kind": "paragraph",
            "text": "**How long should my training clip be?**"
          },
          {
            "kind": "paragraph",
            "text": "Aim to capture one complete attempt, including the cue, your dog’s response and what you do next. The right length depends on the exercise. Check the current in-app instructions for supported video lengths, file sizes and formats."
          },
          {
            "kind": "paragraph",
            "text": "**Can Video Analysis tell me why my dog behaved a certain way?**"
          },
          {
            "kind": "paragraph",
            "text": "A clip can show when your dog turned away, stood up or moved towards your hand. The reason may depend on something outside the frame, such as a sound behind the camera. Use the guidance alongside what you observed in person."
          },
          {
            "kind": "paragraph",
            "text": "**Where can I check access and privacy details before uploading?**"
          },
          {
            "kind": "paragraph",
            "text": "Visit [Puppy Pop Premium](/premium) to check the features included with your plan. For information about how the Academy handles information you submit, read the **Privacy Policy publication details pending**. You can also **Academy contact channel pending** if you have a question about a recording."
          }
        ],
        "faqs": []
      },
      {
        "heading": "Review your next training session",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose a clip from an exercise you and your dog are already practising. Open Video Analysis, review the moment you were curious about and take one useful adjustment into your next session."
          },
          {
            "kind": "downloads"
          }
        ]
      }
    ],
    "seoTitle": "Dog Training Video Analysis | The Puppy Pop Academy",
    "seoDescription": "Upload a clip of your dog training session and get feedback on your timing, consistency and technique, so you know exactly what to change next time.",
    "source": "Features/Video Analysis.docx"
  },
  "/features/progress-tracking": {
    "title": "Track your dog’s training progress",
    "opening": [
      {
        "kind": "paragraph",
        "text": "**Progress Tracking** in The Puppy Pop Academy helps you look back at the lessons you’ve completed and pick up where you left off. Use your training history alongside what you notice at home to decide whether to repeat an exercise, try it in a different setting or choose a new skill."
      },
      {
        "kind": "downloads"
      }
    ],
    "sections": [
      {
        "heading": "Why Tracking Your Dog's Training Progress Helps",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Training rarely improves in a straight line. A great week of recall can be followed by a day when your dog ignores you completely. Without a record, it's easy to feel like nothing's working, and to give up."
          },
          {
            "kind": "paragraph",
            "text": "Keeping track helps you stick with it. A [review of 138 studies](https://www.apa.org/news/press/releases/2015/10/progress-goals) published by the American Psychological Association, mostly on personal health goals, found that the more often people monitored their progress, the more likely they were to reach their goal. Recording progress made the effect even stronger."
          },
          {
            "kind": "paragraph",
            "text": "Dog training works the same way. When you can see progress, you keep showing up. And consistency is what turns a lesson into a habit for your dog."
          }
        ]
      },
      {
        "heading": "How progress tracking works",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "**1. Look back at your completed lessons**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Open your training history to see the lessons you’ve worked through. This is especially helpful after a break or when you’ve been working on more than one skill. You might have practised recall in the garden over the weekend and loose lead walking during the week. Your lesson history gives you a starting point for either one."
          },
          {
            "kind": "ordered",
            "items": [
              "**2. Notice what your dog can do today**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "A completed lesson tells you what you’ve practised. Your dog’s response helps you decide how well the skill is settling in. Think about the last attempt. Where were you? What did you ask your dog to do? What happened after the first cue?"
          },
          {
            "kind": "paragraph",
            "text": "“My dog turned towards me when I called from the back door” is a useful observation. The next time you practise in that spot, you’ll know what to look for."
          },
          {
            "kind": "ordered",
            "items": [
              "**3. Choose what to practise next**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "If your dog is still getting familiar with an exercise, return to the same lesson. If the skill feels comfortable, choose one small change, such as practising a few steps further away. You can revisit a topic in the [Training Library](/training) or explore [personalised training recommendations](/features/personalised-training) based on your dog’s experience and goals."
          }
        ]
      },
      {
        "heading": "What does dog training progress look like?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Progress can mean your dog responds to a cue more readily, feels comfortable with a routine or uses a familiar skill somewhere new. The change worth noticing depends on the goal you chose."
          },
          {
            "kind": "table",
            "rows": [
              [
                "Training goal",
                "A change you might notice",
                "What to try next"
              ],
              [
                "[Recall training](/training/recall)",
                "Your dog turns and comes to you when called from a few steps away in a quiet room.",
                "Repeat at the same distance before trying from a little further away."
              ],
              [
                "[Loose lead walking](/training/lead-walking)",
                "The lead stays loose from the front door to the gate, a stretch where your dog used to pull.",
                "Start with that familiar stretch on your next walk and notice where the lead first tightens."
              ],
              [
                "[Crate training](/training/crate-training)",
                "Your dog chooses to step into the open crate and settles briefly.",
                "Revisit the same comfortable setup and give your dog another opportunity to settle."
              ],
              [
                "[Toilet training](/training/toilet-training)",
                "You recognise your puppy’s usual wake-up time and get outside for the morning toilet break.",
                "Look for another predictable opportunity, such as after an afternoon nap."
              ]
            ]
          },
          {
            "kind": "paragraph",
            "text": "Sometimes the improvement is yours as much as your dog’s. Spotting a signal earlier or having a reward ready at the right moment can make practice clearer for both of you. For more on reward timing, read [RSPCA Australia’s guide to reward-based dog training](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-is-reward-based-dog-training-and-why-does-the-rspca-support-it)."
          }
        ]
      },
      {
        "heading": "When should you repeat a lesson?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Imagine your dog comes when called across the kitchen. On Saturday, you try from the back door while they’re busy sniffing the garden. They glance up, then go back to the grass. Both sessions belong to the same recall lesson, but you’ve changed the distance, the surroundings and what has your dog’s attention."
          },
          {
            "kind": "paragraph",
            "text": "For your next session, choose just one of those things to change. You might practise near the open back door while keeping the familiar kitchen distance. That gives you something specific to compare when you return to the lesson."
          },
          {
            "kind": "paragraph",
            "text": "If you’re unsure how to make that adjustment, describe both attempts to [LUX AI Coach](/features/lux-ai-coach). A useful question is “My dog comes when I call across the kitchen. What’s a small first step towards practising in the garden?”"
          }
        ]
      },
      {
        "heading": "How Your Progress Shapes What Comes Next",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Progress tracking isn't just a record. After each session, the Academy uses how it went to generate your next lesson and adjust the difficulty. Skills that need more work come back around. Skills your dog has mastered make way for new ones."
          },
          {
            "kind": "paragraph",
            "text": "Your scores also tell you how to train, not just what. A dropping focus score can mean your dog needs shorter sessions, a quieter spot or a break. [See how personalised training works](/features/personalised-training)."
          }
        ]
      },
      {
        "heading": "Achievements That Reward Consistency",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "As you train, achievements and milestones unlock automatically. They celebrate the small wins along the way, so regular training feels rewarding for you too. Think of it as positive reinforcement for the human end of the lead."
          },
          {
            "kind": "paragraph",
            "text": "The point isn't to turn training into a game. It's to make good habits easier to keep."
          }
        ]
      },
      {
        "heading": "What to Do When Your Dog's Progress Stalls",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Every dog hits a plateau. Your progress history helps you spot it early and work out why."
          }
        ]
      },
      {
        "heading": "Your dog is going through adolescence",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Between about 6 and 18 months, many dogs seem to forget what they've learned. A [Newcastle University-led study](https://pmc.ncbi.nlm.nih.gov/articles/PMC7280042) found dogs were less responsive to their owner's cues at around eight months, during puberty, and that this is a passing phase. Keep sessions rewarding, and lower the difficulty for a while."
          }
        ]
      },
      {
        "heading": "Your timing has slipped",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Check it with [Train With Camera](/features/train-with-camera) during a session, or upload a clip to [Video Analysis](/features/video-analysis) afterwards."
          }
        ]
      },
      {
        "heading": "Sessions are too long or too hard",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "If focus scores are dropping, try shorter sessions in a quieter spot, and finish while your dog is still keen."
          }
        ]
      },
      {
        "heading": "You're not sure what's going wrong",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ask [LUX](/features/lux-ai-coach). Describe what's happening and get practical, reward-based steps to try."
          }
        ]
      },
      {
        "heading": "Something has changed suddenly",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A sudden change in behaviour can have a medical cause. Check in with your vet before you change your training."
          }
        ]
      },
      {
        "heading": "Frequently asked questions",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**What can I see in my dog’s training history?**"
          },
          {
            "kind": "paragraph",
            "text": "You can review the completed lessons and training activity available in your account. Depending on your plan and app version, you may also see achievements or recommended next steps. Check [Puppy Pop Premium](/premium) for current feature inclusions."
          },
          {
            "kind": "paragraph",
            "text": "**Does completing a lesson mean my dog has mastered the skill?**"
          },
          {
            "kind": "paragraph",
            "text": "Completing a lesson records that you’ve worked through it. A good way to judge your dog’s understanding is to watch what happens when you try again on another day. A cue that’s familiar at home may still take practice outdoors."
          },
          {
            "kind": "paragraph",
            "text": "**Do I need to film each session to track progress?**"
          },
          {
            "kind": "paragraph",
            "text": "No. You can use your lesson history without filming your dog. If there’s a particular attempt you’d like to look back on, [Video Analysis](/features/video-analysis) lets you review supported training footage separately."
          },
          {
            "kind": "paragraph",
            "text": "**How often should I train to see progress?**"
          },
          {
            "kind": "paragraph",
            "text": "Short, regular sessions usually work better than occasional long ones. A few minutes most days, ending while your dog is still keen, is a good starting point."
          },
          {
            "kind": "paragraph",
            "text": "**Do achievements actually matter?**"
          },
          {
            "kind": "paragraph",
            "text": "They're there to keep you motivated. Consistency is one of the biggest factors in training success, and small rewards for you make it easier to keep going."
          },
          {
            "kind": "paragraph",
            "text": "**Is progress tracking free?**"
          },
          {
            "kind": "paragraph",
            "text": "Full progress tracking is part of [Puppy Pop Premium](/premium). Plans, prices and offers vary by platform, country and eligibility."
          },
          {
            "kind": "paragraph",
            "text": "**Where should I start after a break from training?**"
          },
          {
            "kind": "paragraph",
            "text": "Open the last lesson you worked on and try an easy, familiar part of it. Your dog’s response will help you decide whether to stay with that exercise or continue. If your priorities have changed, you can choose a different goal."
          }
        ],
        "faqs": []
      },
      {
        "heading": "Pick up where you and your dog left off",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Before your next session, look back at one lesson and ask yourself, “What felt easier for my dog this time?” That answer can help you choose the next few minutes of practice."
          },
          {
            "kind": "downloads"
          }
        ]
      }
    ],
    "seoTitle": "Dog Training Progress Tracking | The Puppy Pop Academy",
    "seoDescription": "Track your dog’s training progress with The Puppy Pop Academy. Review completed lessons, revisit familiar skills and decide what to practise next.",
    "source": "Features/Progress Tracking.docx"
  },
  "/training": {
    "title": "Dog Training Library: Step-by-Step Lessons for Every Dog",
    "opening": [
      {
        "kind": "paragraph",
        "text": "Pick a topic below, or let the app work out where your dog should start."
      }
    ],
    "sections": [
      {
        "heading": "Dog Training Library for Puppies and Adult Dogs",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "What would you like your dog to find easier? Coming back when called, walking on a loose lead and settling while you make dinner are different skills. The Puppy Pop Academy Training Library helps you choose a lesson that fits the moment you want to work on."
          },
          {
            "kind": "paragraph",
            "text": "If you’ve just brought a puppy home, start with everyday routines. If your dog already knows the basics, go straight to the skill you want to revisit. Choose a topic below to find your starting point."
          }
        ]
      },
      {
        "heading": "Browse training by goal",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Puppy Training**"
          },
          {
            "kind": "paragraph",
            "text": "The first few days with a puppy bring plenty of questions. What should you practise first? When can you fit it in between meals, naps and play? Start with small, familiar moments, such as helping your puppy turn towards you when you say their name. The puppy training lessons are a starting point for building routines together."
          },
          {
            "kind": "paragraph",
            "text": "[Explore puppy training](/training/puppy-training)"
          },
          {
            "kind": "paragraph",
            "text": "**Recall Training**"
          },
          {
            "kind": "paragraph",
            "text": "Recall is your dog’s response when you call them back. Think about where that response is already reliable. Your dog might come straight to you across the kitchen but carry on sniffing when you call from the back door. Start in a familiar, enclosed space and work towards coming back around everyday distractions."
          },
          {
            "kind": "paragraph",
            "text": "[Explore recall training](/training/recall)"
          },
          {
            "kind": "paragraph",
            "text": "**Toilet Training**"
          },
          {
            "kind": "paragraph",
            "text": "If you’re trying to work out when your puppy needs to go outside, start with a predictable part of the day. Waking from a nap is easier to plan around than an accident you only notice afterwards. Use the toilet training lessons to build a routine, recognise opportunities for a toilet break and reward your puppy when they go in the right place."
          },
          {
            "kind": "paragraph",
            "text": "[Explore toilet training](/training/toilet-training)"
          },
          {
            "kind": "paragraph",
            "text": "**Crate Training**"
          },
          {
            "kind": "paragraph",
            "text": "A useful first goal is for your dog to feel comfortable approaching an open crate. From there, you can practise going inside voluntarily and spending a short, relaxed moment there. This topic is a good starting point if you’re introducing a crate for the first time or want to revisit the introduction at your dog’s pace."
          },
          {
            "kind": "paragraph",
            "text": "[Explore crate training](/training/crate-training)"
          },
          {
            "kind": "paragraph",
            "text": "**Lead Walking**"
          },
          {
            "kind": "paragraph",
            "text": "Where does the lead first tighten on your usual walk? It might happen as soon as you open the gate, or only when your dog spots something interesting further down the footpath. Choose the lead walking lessons to practise walking together on a loose lead, starting with a manageable stretch of your route."
          },
          {
            "kind": "paragraph",
            "text": "[Explore lead walking](/training/lead-walking)"
          },
          {
            "kind": "paragraph",
            "text": "**Alone Time**"
          },
          {
            "kind": "paragraph",
            "text": "Your dog may settle happily while you sit beside them but get up the moment you step into another room. Alone-time practice starts with understanding what your dog already finds comfortable. Explore gradual introductions to brief periods apart, with the next step guided by how your dog responds."
          },
          {
            "kind": "paragraph",
            "text": "[Explore alone-time training](/training/alone-time)"
          },
          {
            "kind": "paragraph",
            "text": "**Behaviour** & Calmness**"
          },
          {
            "kind": "paragraph",
            "text": "Choose this topic if your goal is a quieter moment while life carries on around your dog. That could mean resting on a mat while you prepare dinner or settling nearby while you talk to a visitor. Pick one situation first so you can recognise and reward the calm behaviour you’d like to see again."
          },
          {
            "kind": "paragraph",
            "text": "[Explore behaviour and calmness](/training/behaviour-and-calmness)"
          }
        ]
      },
      {
        "heading": "Which training topic should I choose first?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose the topic that matches the point where your routine becomes difficult. For example, **if your dog pulls on the way to the park, start with Lead Walking. If they reach the park comfortably but struggle to come back when called, start with Recall Training.** Both challenges happen on the same outing, but each needs a different exercise."
          },
          {
            "kind": "paragraph",
            "text": "The same reasoning works at home. If your puppy is uneasy about entering the crate even when you’re beside it, begin with **Crate Training**. If they rest comfortably beside you but become unsettled when you leave the room, **Alone Time** is the more relevant starting point."
          },
          {
            "kind": "paragraph",
            "text": "If you’d like help narrowing it down, tell the Academy about your dog’s age, experience and goals through [Personalised Training](/features/personalised-training)."
          }
        ]
      },
      {
        "heading": "How to use a lesson in everyday life",
        "level": 3,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "**Choose one observable goal.** “Walk from the front door to the gate with a loose lead” gives you something you can recognise during practice.",
              "**Pick a familiar place.** Read the exercise before you begin and have a reward your dog enjoys within reach. That leaves you free to pay attention to your dog.",
              "**Reward the moment you want to repeat.** If you’re practising settling on a mat, offer the reward while your dog is still on the mat. For more about how this works, read [RSPCA Australia’s guide to reward-based dog training](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-is-reward-based-dog-training-and-why-does-the-rspca-support-it).",
              "**Use what happened to choose the next session.** Repeat the exercise if it still takes effort. If it felt comfortable, try one small change. You can revisit completed lessons through [Progress Tracking](/features/progress-tracking)."
            ]
          }
        ]
      },
      {
        "heading": "Not Sure Where to Start? Find Your Dog's Starting Point",
        "level": 2,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "If this sounds like you",
                "Start with"
              ],
              [
                "\"We've just brought home a new puppy.\"",
                "[Puppy Training](/training/puppy-training), [Toilet Training](/training/toilet-training) and [Crate Training](/training/crate-training)"
              ],
              [
                "\"My dog pulls on every walk.\"",
                "[Lead Walking](/training/lead-walking)"
              ],
              [
                "\"My dog won't come back when I call.\"",
                "[Recall Training](/training/recall)"
              ],
              [
                "\"My dog gets upset when I leave the house.\"",
                "[Alone Time](/training/alone-time)"
              ],
              [
                "\"My dog jumps on visitors and can't settle.\"",
                "[Behaviour & Calmness](/training/behaviour-and-calmness)"
              ],
              [
                "\"We've adopted an adult or rescue dog.\"",
                "Behaviour & Calmness and Alone Time, then Recall Training"
              ],
              [
                "\"My teenage dog has stopped listening.\"",
                "Recall Training and Behaviour & Calmness"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Training Library FAQs",
        "level": 2,
        "blocks": [],
        "faqs": [
          {
            "question": "Can I start with an adult or rescue dog?",
            "answer": "Yes. Start with what you can observe today. An adult rescue dog may already walk comfortably on a lead but need help settling in a new home. Choose the topic that fits their current routine, even if you know very little about their previous training."
          },
          {
            "question": "Do I need to complete the training topics in order?",
            "answer": "You can choose a topic directly from the library. If toilet breaks are the most pressing part of your puppy’s routine, start there. Return to puppy foundations or try another topic when your priorities change."
          },
          {
            "question": "What if a lesson goes well at home but feels harder outside?",
            "answer": "Think about what changed. Distance, passing people and interesting smells can make the same exercise feel different. Return to a setting where your dog was comfortable, then adjust one thing at a time. If you have a specific question, describe both attempts to [LUX AI Coach](/features/lux-ai-coach)."
          },
          {
            "question": "Where can I see how the training tools work together?",
            "answer": "Visit [How The Puppy Pop Academy Works](/how-it-works) for the walkthrough from choosing a lesson to practising it and reviewing your progress. For current plan inclusions, see [Puppy Pop Premium](/premium)."
          }
        ]
      },
      {
        "heading": "Start your first training lesson",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Pick something you and your dog will do today. It might be the first toilet break after a nap or the first few steps of your evening walk. Open The Puppy Pop Academy and choose a lesson for that moment."
          },
          {
            "kind": "downloads"
          }
        ]
      }
    ],
    "seoTitle": "Dog Training Library for Puppies & Adult Dogs | The Puppy Pop Academy",
    "seoDescription": "Browse reward-based dog training lessons for puppies and adult dogs. Choose a goal, from toilet training and recall to loose lead walking and settling at home.",
    "source": "Training Library/Training.docx"
  },
  "/training/puppy-training": {
    "title": "Puppy Training: How to Train Your New Puppy, Step by Step",
    "opening": [
      {
        "kind": "paragraph",
        "text": "This guide covers what to teach first, a schedule for your first eight weeks together, and how to handle the most common puppy problems."
      }
    ],
    "sections": [
      {
        "heading": "What Puppy Training Covers",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Good puppy training builds a handful of foundations. Get these right and everything else gets easier."
          },
          {
            "kind": "table",
            "rows": [
              [
                "Foundation",
                "Why it matters",
                "Go deeper"
              ],
              [
                "Toilet training",
                "Builds good habits early, with fewer accidents at home",
                "[Toilet Training](/training/toilet-training)"
              ],
              [
                "Crate training and settling",
                "Gives your puppy a safe place to rest, and helps with sleep and travel",
                "[Crate Training](/training/crate-training)"
              ],
              [
                "Name and attention",
                "Your puppy learns to look to you, which every other cue builds on",
                "—"
              ],
              [
                "First cues: sit, down and come",
                "Simple, useful behaviours you can reward many times a day",
                "[Recall Training](/training/recall)"
              ],
              [
                "Gentle handling",
                "Makes grooming, vet visits and nail trims easier for life",
                "—"
              ],
              [
                "Socialisation",
                "Helps your puppy grow into a confident, friendly adult",
                "See Section 3"
              ],
              [
                "Gentle mouth manners",
                "Teaches your puppy to put their teeth on toys, not hands",
                "See Section 6"
              ],
              [
                "Short spells alone",
                "Helps prevent problems with being left later on",
                "[Alone Time](/training/alone-time)"
              ],
              [
                "First steps on the lead",
                "Starts calm walking habits before your puppy gets bigger",
                "[Lead Walking](/training/lead-walking)"
              ],
              [
                "Settling and calm",
                "Teaches your puppy to switch off, not just switch on",
                "[Behaviour & Calmness](/training/behaviour-and-calmness)"
              ]
            ]
          }
        ]
      },
      {
        "heading": "What should I teach my puppy first?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Build a toilet routine around naps and meals**"
          },
          {
            "kind": "paragraph",
            "text": "Choose the spot you’d like your puppy to use and take them there when they wake, after meals and regularly throughout the day. Stay nearby so you can reward them as soon as they finish. If you find an accident later, clean it up calmly. Think back to what your puppy was doing beforehand so you can offer an earlier toilet break next time."
          },
          {
            "kind": "paragraph",
            "text": "For more on recognising the signs and timing the reward, read [RSPCA Australia’s puppy toilet training advice](https://kb.rspca.org.au/categories/companion-animals/dogs/caring-for-my-dog/how-can-i-toilet-train-my-puppy-or-adult-dog). [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/caring-for-my-dog/how-can-i-toilet-train-my-puppy-or-adult-dog)"
          },
          {
            "kind": "paragraph",
            "text": "[Explore the Academy’s toilet training lessons](/training/toilet-training)"
          },
          {
            "kind": "paragraph",
            "text": "**Teach your puppy to look towards you when they hear their name**"
          },
          {
            "kind": "paragraph",
            "text": "A good first goal is simple: say your puppy’s name once and have them glance your way. That little turn of the head is the whole exercise. Your puppy can earn the reward with all four paws exactly where they are."
          },
          {
            "kind": "ordered",
            "items": [
              "**Start somewhere quiet.** Sit near your puppy with a few small treats ready. Choose a moment when they’re awake and comfortable.",
              "**Reward a glance.** When your puppy happens to look at you, give them a treat. Let them look away and try this a few times.",
              "**Introduce their name.** When they’re looking slightly away, say their name once in a friendly voice. Reward them as soon as they turn towards you.",
              "**Finish while they’re interested.** After a few easy turns, let your puppy go back to exploring. Try again during another quiet moment."
            ]
          },
          {
            "kind": "paragraph",
            "text": "If your puppy carries on sniffing, give them a moment. Next time, practise somewhere quieter or start a little closer. For another walkthrough, see [Dogs Trust’s guide to teaching your dog their name](https://www.dogstrust.org.uk/dog-advice/training/basics/name-training). [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/basics/name-training)"
          }
        ]
      },
      {
        "heading": "Help your puppy settle while you’re nearby",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Put a mat beside your chair during a quiet part of the day. When your puppy chooses to lie on it, place a reward gently between their front paws. Keeping it within reach means they can enjoy it while they’re still lying down. It also gives you something specific to notice the next time they settle there on their own."
          }
        ]
      },
      {
        "heading": "What if a lesson works one day and feels harder the next?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Imagine your puppy responds to their name in the kitchen on Monday. On Tuesday, you try it in the same spot just as someone opens the fridge. The room is familiar, but your puppy has something much more interesting to investigate. Try again when the kitchen is quiet before deciding the lesson was too difficult."
          },
          {
            "kind": "paragraph",
            "text": "If you’re unsure **which skill to work on**, [Personalised Training](/features/personalised-training) uses your puppy’s age, experience and your goals to suggest a starting point. If you know the skill but have a question about **what happened during practice**, ask [LUX AI Coach](/features/lux-ai-coach). A useful question might be, “My puppy stays on the mat while I’m sitting down but follows me the moment I stand. What smaller step could we try?”"
          }
        ]
      },
      {
        "heading": "How The Puppy Pop Academy Helps You Train Your Puppy",
        "level": 2,
        "blocks": [
          {
            "kind": "bullet",
            "items": [
              "**A plan built for your puppy.** Tell the app your puppy's age and what you want to work on. [Get a personalised plan for puppy training](/features/personalised-training), with each next lesson set by how the last one went.",
              "**Feedback while you **practise**.** Prop up your phone for sit, down and recall games. [Practise this with Train With Camera](/features/train-with-camera) to get real-time feedback on your timing.",
              "**Answers at 11pm.** Crate crying or a sudden biting phase? LUX, your AI dog training coach, is there whenever a question comes up.",
              "**A second look at tricky moments.** Film a toilet trip or crate session and upload it to [Video Analysis](/features/video-analysis) for feedback.",
              "**Progress you can see.** [Track your dog's progress](/features/progress-tracking) from the first week home, with session scores and achievements along the way."
            ]
          }
        ]
      },
      {
        "heading": "Puppy School and When to Get Extra Help",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A good puppy school pairs well with the app. [RSPCA Australia recommends a reward-based puppy school](https://www.rspca.org.au/latest-news/blog/what-you-need-to-know-about-positive-dog-training/), which is also great for socialisation. Choose a class that uses reward-based methods only, and check vaccination requirements with your vet first."
          },
          {
            "kind": "paragraph",
            "text": "Talk to your vet or a veterinary behaviourist if your puppy:"
          },
          {
            "kind": "bullet",
            "items": [
              "Shows fear that isn't improving",
              "Growls, snaps or bites with a stiff, tense body",
              "Has a sudden change in behaviour, eating or energy"
            ]
          }
        ]
      },
      {
        "heading": "Puppy training FAQs",
        "level": 2,
        "blocks": [],
        "faqs": [
          {
            "question": "When can I start training a new puppy at home?",
            "answer": "You can introduce gentle routines as your puppy settles in. Show them their toilet spot when they wake and give them a comfortable place to rest. Try a short name game later, when they’re alert and interested in you."
          },
          {
            "question": "How long should a puppy training session last?",
            "answer": "For a first exercise, a few attentive repetitions are enough. If your puppy turns towards you two or three times during the name game, you can finish there. If they wander off sooner, let them take a break and try again later."
          },
          {
            "question": "Should everyone in the family use the same words?",
            "answer": "Yes. Agree on the word and the action you’re rewarding. For example, your puppy’s name can mean “look towards me”, while “come” means “move towards me”. If everyone uses those words consistently, your puppy gets the same message whichever family member is practising."
          }
        ]
      },
      {
        "heading": "Start your first puppy training lesson",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose one moment that’s coming up today. If your puppy is about to wake, start with the trip to their toilet spot. If they’re pottering around beside you, have a reward ready and try their name. Open The Puppy Pop Academy to find a lesson for that moment."
          },
          {
            "kind": "downloads"
          }
        ]
      }
    ],
    "seoTitle": "Puppy Training Guide & Lessons | The Puppy Pop Academy",
    "seoDescription": "Bringing home a puppy? Learn what to teach first, from toilet and crate training to socialisation and first cues, with reward-based lessons in the app.",
    "source": "Training Library/Puppy Training.docx"
  },
  "/training/recall": {
    "title": "Recall training for puppies and adult dogs",
    "opening": [
      {
        "kind": "paragraph",
        "text": "The Puppy Pop Academy helps you practise recall in small steps. Start with a return from a few paces away at home, then build towards calling your dog back in the garden and on walks. Whether you’re teaching a puppy their first recall or helping an adult dog respond more consistently, you can choose a lesson that fits where you are today."
      },
      {
        "kind": "downloads"
      }
    ],
    "sections": [
      {
        "heading": "Why Recall Is the Most Important Skill You'll Teach",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "[RSPCA Australia](https://kb.rspca.org.au/knowledge-base/how-can-i-teach-my-dog-recall-to-come-when-called/) calls recall one of the most important skills you can teach your dog, and notes that research has found recall problems are a significant issue for owners. Get it right and everyday life with your dog changes."
          },
          {
            "kind": "table",
            "rows": [
              [
                "Benefit",
                "What it means for you"
              ],
              [
                "Safety",
                "Call your dog away from a road, wildlife, another dog or something they shouldn't eat"
              ],
              [
                "Freedom",
                "Off-lead runs in designated areas become possible"
              ],
              [
                "Peace of mind",
                "Walks feel relaxing again, not stressful"
              ],
              [
                "A stronger bond",
                "Recall games are fun, and your dog learns that coming to you always pays off"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Why Won't My Dog Come When Called?",
        "level": 2,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "Reason",
                "What's happening",
                "What to do"
              ],
              [
                "Coming back means the fun ends",
                "You only call at the end of the park visit",
                "Call often, reward, then let your dog go and play again"
              ],
              [
                "The word has lost its meaning",
                "\"Come\" has been said many times without follow-through",
                "Start fresh with a new recall word"
              ],
              [
                "The world is more exciting",
                "Smells, other dogs and birds win",
                "Build up distractions slowly, and use better rewards"
              ],
              [
                "It hasn't been practised there",
                "A recall that works at home won't automatically work at the park",
                "Practise in each new place, starting somewhere easy"
              ],
              [
                "Your dog is a teenager",
                "[Research led by Newcastle University](https://pmc.ncbi.nlm.nih.gov/articles/PMC7280042) found dogs respond less to their owner's cues during adolescence, as a passing phase",
                "Go back a step, keep it rewarding and use a long line"
              ],
              [
                "Coming back has been unpleasant",
                "Your dog was told off when they finally arrived",
                "Make every arrival great. Never punish a dog for coming back, even if it took a"
              ]
            ]
          }
        ]
      },
      {
        "heading": "What if my dog doesn’t come when called?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**My dog looks at me but stays where they are.** That glance tells you they noticed the call. On the next attempt, stand closer and take a step away as you give the cue. Reward them when they cover the short distance to you."
          },
          {
            "kind": "paragraph",
            "text": "**My dog comes halfway and stops.** Check where you usually deliver the reward. If you step forward to meet them every time, halfway may feel like the finish. Make the next attempt short enough for your dog to reach your side, then reward them there."
          },
          {
            "kind": "paragraph",
            "text": "**My dog comes indoors but ignores me on walks.** Notice what had their attention when you called. If they were absorbed in a scent, try the next recall just as they lift their head. If a passing dog made it difficult, practise further from that distraction. When a call goes unanswered, calmly go closer and reset. Welcome your dog when they return, even if it took longer than you hoped. [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/training/how-can-i-teach-my-dog-recall-to-come-when-called)"
          },
          {
            "kind": "paragraph",
            "text": "If you’re unsure which adjustment to make, describe the attempt to [LUX AI Coach](/features/lux-ai-coach). A useful question is “My dog comes all the way back in the hallway but stops halfway in the garden. What could I change for our next practice?”"
          }
        ]
      },
      {
        "heading": "How to teach your dog to come when called",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "**1. Choose a recall cue everyone can use**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Pick a short word, such as “come” or “here”, and agree on it with the people who walk your dog. Your dog’s name can ask for their attention. The recall cue tells them what to do next. If your puppy is still learning to look towards you when they hear their name, start with the name game in [Puppy Training](/training/puppy-training)."
          },
          {
            "kind": "ordered",
            "items": [
              "**2. **Practise** the first return a few steps apart**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Choose a quiet room and have a small treat or favourite toy ready. When your dog is nearby, get their attention, say your recall cue once in a friendly voice and take a couple of steps away. Give them time to follow. A hallway works well for this first exercise because the distance is short and you can clearly see when your dog turns towards you."
          },
          {
            "kind": "ordered",
            "items": [
              "**3. Reward your dog when they reach you**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Welcome your dog as they approach and give the reward close to your leg. This shows them where the exercise finishes. If you usually hold the treat out at arm’s length, try keeping it ready by your side. You can then reward your dog for coming close enough for you to reach their harness."
          },
          {
            "kind": "ordered",
            "items": [
              "**4. Let them go back to what they were doing**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "During practice in a secure space, reward the return and then let your dog go back to exploring. On a walk, you can do the same while keeping the lead attached. Coming back to you can mean a treat and another chance to sniff, even when it’s nowhere near time to go home. [RSPCA Australia’s guide to teaching recall](https://kb.rspca.org.au/categories/companion-animals/dogs/training/how-can-i-teach-my-dog-recall-to-come-when-called) explains how to use this approach as distractions increase. [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/training/how-can-i-teach-my-dog-recall-to-come-when-called)"
          },
          {
            "kind": "paragraph",
            "text": "**Take recall training from the house to the garden**"
          },
          {
            "kind": "paragraph",
            "text": "A dog who comes back across the whole kitchen may find a two-step recall in the garden much harder. The distance is shorter, but there are birds, scents and sounds to investigate. **When you make the setting harder, make the first return easier.**"
          },
          {
            "kind": "paragraph",
            "text": "Keep your dog on a lead near roads, however well practice has gone at home. For outdoor exercises, [Dogs Trust’s recall training guide](https://www.dogstrust.org.uk/dog-advice/training/basics/recall-training) explains how to introduce distractions and use a long line attached to a harness."
          }
        ]
      },
      {
        "heading": "Recall training FAQs",
        "level": 2,
        "blocks": [],
        "faqs": [
          {
            "question": "When can I start puppy recall training?",
            "answer": "You can introduce a simple recall game once your puppy feels comfortable practising with you at home. Choose a moment when they’re awake, interested and only a few steps away. A couple of enjoyable returns give you something to build on next time."
          },
          {
            "question": "Can an adult or rescue dog learn recall?",
            "answer": "Yes. Begin in a familiar, secure place and choose a cue you can use consistently. If you’re still getting to know your dog, start by discovering what they enjoy when they reach you. For one dog that might be a small treat. For another it might be a brief game with a favourite toy."
          },
          {
            "question": "How can two people practise recall together?",
            "answer": "Stand a short distance apart in the house or an enclosed garden. One person calls while the other stays quiet. Reward the dog when they reach the person who called, give them a moment to finish, then swap roles. This gives everyone a chance to practise the same cue and reward the same response."
          },
          {
            "question": "How do I know my dog’s recall is improving?",
            "answer": "Look for a specific change you can observe. Perhaps your dog used to glance up when you called from the back door and now comes all the way to you. Or they can return from the same distance with a mild distraction nearby. Use [Progress Tracking](/features/progress-tracking) to revisit the lesson, and use what you see during practice to choose your next step. **Start your dog’s first recall lesson** Choose the easiest return your dog can make today. If that’s three steps across the living room, start there. Open The Puppy Pop Academy, choose recall as your training goal and have a reward ready for the moment your dog reaches you."
          }
        ]
      }
    ],
    "seoTitle": "Dog Recall Training at Home | The Puppy Pop Academy",
    "seoDescription": "Teach your puppy or adult dog to come when called. Start recall training at home with reward-based lessons, then build up to practising around distractions.",
    "source": "Training Library/Recall Training.docx"
  },
  "/training/toilet-training": {
    "title": "Toilet training for puppies and adult dogs",
    "opening": [
      {
        "kind": "paragraph",
        "text": "The Puppy Pop Academy’s toilet training lessons help you build that routine into your day. Whether you’re bringing home a new puppy or showing an adult rescue dog where to go, start with the part of the day that catches you out most often."
      },
      {
        "kind": "downloads"
      }
    ],
    "sections": [
      {
        "heading": "When Does a Puppy Need to Go to the Toilet?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Puppies have small bladders and limited control, so they need to go often. [RSPCA UK](https://rspca.org.uk/adviceandwelfare/pets/dogs/training/toilettraining) notes that dogs don't have full bladder capacity until they're around 12 months old."
          },
          {
            "kind": "paragraph",
            "text": "**Take your puppy out at these times:**"
          },
          {
            "kind": "bullet",
            "items": [
              "As soon as they wake up, including after naps",
              "Shortly after eating or drinking",
              "After play or any excitement",
              "Before bed",
              "Regularly in between, especially in the first few weeks"
            ]
          }
        ]
      },
      {
        "heading": "How to toilet train a puppy at home",
        "level": 3,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "Choose a toilet spot you can reach easily"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Pick a suitable spot and use the same route while your puppy is learning. Keep a lead and a few treats handy so you can go as soon as they wake or start looking for a place to toilet. If you live in a flat, allow for the time it takes to reach the lift or stairs."
          },
          {
            "kind": "ordered",
            "items": [
              "Learn what your puppy does just before they go"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Watch what happens when your puppy leaves a game or wanders away from you. Some puppies start sniffing one patch of floor, turning in a circle or looking for a quiet corner. If you notice that pattern, calmly guide them to their toilet spot. In the early days, offer frequent breaks even if they haven’t learnt to ask at the door. [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/basics/house-or-toilet-training)"
          },
          {
            "kind": "ordered",
            "items": [
              "Stay with them and reward the finish"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Give your puppy a quiet moment to sniff. As soon as they finish toileting, offer praise and a small treat while you’re both still at the spot. If the treats are in the kitchen, the reward may arrive just as your puppy walks back through the door. Keeping one in your pocket makes the timing easier. [Read RSPCA Australia’s guide to toilet training puppies and adult dogs](https://kb.rspca.org.au/categories/companion-animals/dogs/caring-for-my-dog/how-can-i-toilet-train-my-puppy-or-adult-dog). [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/caring-for-my-dog/how-can-i-toilet-train-my-puppy-or-adult-dog)"
          },
          {
            "kind": "ordered",
            "items": [
              "Adjust the next break to what you notice"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Suppose the morning trip goes well, but you keep finding a puddle after the afternoon tug game. Try taking your puppy to their spot as soon as that game ends. A brief note on your phone about when they woke, ate, played or had an accident can help everyone in the household spot the same pattern."
          },
          {
            "kind": "paragraph",
            "text": "A daily puppy toilet training routine"
          },
          {
            "kind": "paragraph",
            "text": "Use familiar events to plan toilet trips and offer additional opportunities between them. Young puppies may also need a break during the night."
          }
        ]
      },
      {
        "heading": "Puppy Toilet Training Schedule: A Sample Day",
        "level": 2,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "Time",
                "What happens"
              ],
              [
                "6:30am",
                "Wake up, then straight outside to the toilet spot"
              ],
              [
                "7:00am",
                "Breakfast, then outside shortly after"
              ],
              [
                "8:00am",
                "Play and a short training session, then outside"
              ],
              [
                "9:00am",
                "Nap in the crate or bed, then outside as soon as they wake"
              ],
              [
                "Midday",
                "Lunch, then outside"
              ],
              [
                "Afternoon",
                "Regular toilet breaks, plus after every nap and play session"
              ],
              [
                "5:30pm",
                "Dinner, then outside"
              ],
              [
                "Evening",
                "Calm time, with a trip outside after any play"
              ],
              [
                "10:00pm",
                "Last toilet trip before bed"
              ],
              [
                "Overnight",
                "Young puppies may need a quick, quiet trip outside"
              ]
            ]
          },
          {
            "kind": "paragraph",
            "text": "Adjust the times to suit your day. What matters is the pattern: outside after sleeping, eating and playing. In the app, your [personalised training plan](/features/personalised-training) builds toilet training into your puppy's daily lessons."
          }
        ]
      },
      {
        "heading": "What to do when toilet training goes off track",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**My puppy goes outside, then wees as soon as we come in**"
          },
          {
            "kind": "paragraph",
            "text": "Think about what happened outside. Your puppy may have spent the whole trip chasing a leaf or watching someone over the fence. On the next visit, use a quieter spot and give them time. If they come back in without toileting, keep them nearby and offer another trip shortly afterwards. [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/basics/house-or-toilet-training)"
          },
          {
            "kind": "paragraph",
            "text": "**I’ve found an accident in the house**"
          },
          {
            "kind": "paragraph",
            "text": "Calmly clean the area with a pet-safe enzymatic cleaner, following the product instructions. Scolding can make a dog reluctant to toilet in front of you, including when you take them outside. The useful detail is what happened before the accident. If your puppy woke while you were busy making dinner, that’s the break to plan for tomorrow. [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/caring-for-my-dog/how-can-i-toilet-train-my-puppy-or-adult-dog)"
          },
          {
            "kind": "paragraph",
            "text": "**My previously toilet-trained dog has started having accidents**"
          },
          {
            "kind": "paragraph",
            "text": "If a reliably house-trained dog suddenly starts toileting indoors, contact your vet. A change in how often they need to go, or signs of discomfort, can have a health-related cause. Note when the change started and what you’ve observed. [Read Dogs Trust’s advice on changes in toilet habits](https://www.dogstrust.org.uk/dog-advice/training/unwanted-behaviours/toileting-in-the-house)."
          }
        ]
      },
      {
        "heading": "How The Puppy Pop Academy Makes Toilet Training Easier",
        "level": 2,
        "blocks": [
          {
            "kind": "bullet",
            "items": [
              "**A routine built around your puppy.** [Get a personalised plan for toilet training](/features/personalised-training) that fits toilet trips into your puppy's day, alongside crate and settling lessons.",
              "**Check your timing.** Rewards that come too late are the most common toilet training slip. Film a toilet trip and upload it to [Video Analysis](/features/video-analysis) to see whether your reward lands in time.",
              "**Answers when accidents happen.** \"My puppy wees inside right after we come back in. What am I doing wrong?\" [Ask LUX about toilet training](/features/lux-ai-coach), any time of day.",
              "**See the wins add up.** [Track your dog's progress](/features/progress-tracking) through your toilet training lessons, with achievements along the way."
            ]
          }
        ]
      },
      {
        "heading": "Get the Full Toilet Training Program With Puppy Pop Premium",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Puppy Pop Premium unlocks Premium Academy content, along with personalised training plans, expanded LUX coaching, Train With Camera, training video analysis and progress tracking."
          }
        ]
      },
      {
        "heading": "Toilet training FAQs",
        "level": 2,
        "blocks": [],
        "faqs": [
          {
            "question": "How long does it take to toilet train a puppy?",
            "answer": "It can take weeks or months, and different parts of the routine can fall into place at different times. Look for changes you can see. Perhaps your puppy now goes at their usual spot after breakfast, or you recognise their after-play signal in time to open the door. Those are useful signs of progress, even if occasional accidents still happen. [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/basics/house-or-toilet-training)"
          },
          {
            "question": "Can I toilet train a puppy in an apartment?",
            "answer": "Yes. Choose a consistent, accessible toilet area and plan around the time it takes to get there. If you use a designated indoor toilet area or puppy pad, guide your puppy to that spot and reward them when they finish. If outdoors is your longer-term goal, introduce regular trips to the outdoor spot as your routine allows. [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/caring-for-my-dog/how-can-i-toilet-train-my-puppy-or-adult-dog)"
          },
          {
            "question": "Can I teach my dog a word for going to the toilet?",
            "answer": "Yes. Choose a short phrase, such as “go toilet”, and say it quietly as your dog begins to go in the right place. Reward them when they finish. Once the phrase is familiar, try saying it when you reach their usual spot at a time they’re likely to need it. [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/basics/house-or-toilet-training)"
          },
          {
            "question": "How do I toilet train an adult rescue dog?",
            "answer": "Show your dog which door and toilet area to use from their first day in your home. Go with them regularly, give them time to explore the spot and reward them for using it. Even a dog who was house-trained elsewhere has a new route and household routine to learn. For help choosing a starting lesson, explore [Personalised Training](/features/personalised-training). **Start with your dog’s next toilet break** Choose one break you’d like to get right more often. Open the **Toilet Training** lessons in The Puppy Pop Academy and try the routine the next time your dog wakes, eats or finishes a game. If one part keeps catching you out, bring that specific question to [LUX AI Coach](/features/lux-ai-coach). “Our morning toilet trip goes well, but I keep missing the one after play. What could I change?” is a good place to start."
          }
        ]
      }
    ],
    "seoTitle": "Puppy Toilet Training Guide | The Puppy Pop Academy",
    "seoDescription": "Toilet train your puppy or adult dog with a simple routine, well-timed rewards and fewer accidents. Step-by-step, reward-based guidance from day one.",
    "source": "Training Library/Toilet Training.docx"
  },
  "/training/crate-training": {
    "title": "Crate Training: How to Help Your Dog Love Their Crate",
    "opening": [
      {
        "kind": "paragraph",
        "text": "This guide covers choosing the right crate, a six-step method, how long is too long, and what to do when your puppy cries."
      }
    ],
    "sections": [
      {
        "heading": "Why Crate Train Your Dog?",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "[PDSA](https://pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/puppies-dogs/crate-training) describes the main aim of crate training as giving your dog a safe space of their own. Done well, it helps with:"
          },
          {
            "kind": "bullet",
            "items": [
              "**Rest:** a quiet den to retreat to when your dog is tired or overwhelmed",
              "**Settling and sleep:** a consistent place to sleep, especially in the first weeks home",
              "**Toilet training:** a structure that makes the [toilet routine](/training/toilet-training) easier to manage",
              "**Safety:** somewhere secure for short periods when you can't supervise a chewing puppy",
              "**Travel and vet visits:** a familiar space makes car trips and vet stays less stressful"
            ]
          }
        ]
      },
      {
        "heading": "Is crate training cruel?",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Not when it's done well. [RSPCA Australia](https://kb.rspca.org.au/?p=11660) calls crate training an effective tool for puppies and adult dogs. It also notes that a crate isn't right for every dog, should never replace exercise and enrichment, and that dogs shouldn't be left alone for long periods, in or out of a crate."
          }
        ]
      },
      {
        "heading": "How to crate train your puppy step by step",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "**1. Let your puppy explore the entrance**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Sit nearby with the door secured open. If your puppy looks towards the crate or walks over to sniff it, offer a small reward. Place the next treat at the entrance, within easy reach. If they choose to walk away, give them room. The first session can finish after a single curious visit."
          },
          {
            "kind": "ordered",
            "items": [
              "**2. Reward a pause inside the open crate**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Once your puppy walks in willingly, place a treat on their bedding. If they stay inside after eating it, quietly offer another within reach. If they choose to lie down, place the reward near their paws so they can enjoy it without getting up."
          },
          {
            "kind": "paragraph",
            "text": "Look for a moment when your puppy stays inside even though the way out is clear. That’s a useful sign they’re beginning to settle. [rspcasa.org.au](https://www.rspcasa.org.au/wp-content/uploads/2022/09/Puppy-handout-crate-training.pdf)"
          },
          {
            "kind": "ordered",
            "items": [
              "**3. Introduce the movement of the door**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "When your puppy regularly rests in the open crate, sit beside them and move the door a little, then open it again. Watch what happens. If they remain loose and comfortable, reward them. Over several easy attempts, work towards briefly closing the door and opening it straight away."
          },
          {
            "kind": "paragraph",
            "text": "If your puppy stands up the moment your hand reaches for the latch, make the next attempt smaller. You might simply touch the door and take your hand away. [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/home/crate-training)"
          },
          {
            "kind": "ordered",
            "items": [
              "**4. Build duration and distance separately**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "At first, stay beside the crate while the door is closed for a few seconds. When you introduce movement of your own, shorten the exercise again. Standing up and sitting back down is already a change for a puppy who has only practised with you sitting still."
          },
          {
            "kind": "paragraph",
            "text": "Resting in a crate while you’re beside it and feeling comfortable when you leave the room are separate skills. For gradual practice with brief absences, follow the Academy’s [Alone Time training lessons](/training/alone-time)."
          },
          {
            "kind": "paragraph",
            "text": "**What if my puppy whines or scratches at the crate?**"
          },
          {
            "kind": "paragraph",
            "text": "If your puppy becomes distressed, calmly end the session and let them out safely. Check whether they need a toilet break or company. On the next attempt, return to the last step where they were comfortable. For a puppy who settled until the door closed, that might mean another session resting inside with the door open."
          },
          {
            "kind": "paragraph",
            "text": "Repeated panting, trembling, frantic scratching or attempts to escape are reasons to stop closed-door practice. If fear persists, speak with your vet or a qualified behaviourist before continuing. [Dogs Trust’s crate training guide](https://www.dogstrust.org.uk/dog-advice/training/home/crate-training) explains how to recognise discomfort and adjust the exercise. [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/home/crate-training)"
          },
          {
            "kind": "paragraph",
            "text": "**Crate training your puppy at night**"
          },
          {
            "kind": "paragraph",
            "text": "Set up a sleeping spot close enough for you to hear and respond to your puppy. If they’re still learning to relax in the crate, leave the door secured open within a puppy-safe sleeping area. A puppy who has had a few comfortable daytime visits may still need company and toilet breaks overnight. [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/puppy/new-home)"
          },
          {
            "kind": "paragraph",
            "text": "Offer a toilet opportunity before bed. If your puppy wakes and needs to go, keep the trip quiet and guide them back to their sleeping area afterwards. You can build a routine for mornings, naps and overnight breaks with the Academy’s [Toilet Training lessons](/training/toilet-training)."
          }
        ]
      },
      {
        "heading": "Choosing and Setting Up the Right Crate",
        "level": 3,
        "blocks": []
      },
      {
        "heading": "Size",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "The crate should be big enough for your dog to stand up, lie down, stretch out and turn around. For a puppy, buy a crate to fit their adult size (with a divider to make it smaller for now), or plan to upgrade as they grow."
          }
        ]
      },
      {
        "heading": "Type",
        "level": 3,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "Crate type",
                "Good for",
                "Keep in mind"
              ],
              [
                "Wire",
                "Everyday use at home, with good airflow and visibility",
                "Add a cover over part of it if your dog likes a cosier den"
              ],
              [
                "Plastic",
                "A cosy, enclosed feel, and travel",
                "Check it has enough ventilation"
              ],
              [
                "Fabric",
                "Light, foldable travel use",
                "Not suitable for puppies or dogs who chew"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Where to put it",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "In a quiet spot that's still close to family life, so your dog doesn't feel shut away. For a new puppy, keep the crate near your bed for the first nights, so you can hear when they need a toilet trip."
          }
        ]
      },
      {
        "heading": "What to put inside",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Soft bedding, a safe long-lasting chew, and nothing your dog could choke on or swallow."
          }
        ]
      },
      {
        "heading": "How The Puppy Pop Academy Helps With Crate Training",
        "level": 2,
        "blocks": [
          {
            "kind": "bullet",
            "items": [
              "**Steps at your puppy's pace.** [Get a personalised plan for crate training](/features/personalised-training) that only moves on when your puppy is ready, and steps back if they're not.",
              "**Practise** the \"bed\" cue with feedback.** [Practise this with Train With Camera](/features/train-with-camera) to get real-time feedback on your cue and reward timing.",
              "**See what happens when you leave the room.** Film your puppy's crate time and upload it to [Video Analysis](/features/video-analysis) to see how they settle.",
              "**Help at 11pm.** \"How do I stop my puppy crying in the crate at night?\" [Ask LUX about crate training](/features/lux-ai-coach) and get calm, practical steps.",
              "**See the progress.** [Track your dog's progress](/features/progress-tracking) as crate time builds from seconds to settled naps."
            ]
          }
        ]
      },
      {
        "heading": "Get the Full Crate Training Program With Puppy Pop Premium",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Puppy Pop Premium unlocks Premium Academy content, along with personalised training plans, expanded LUX coaching, Train With Camera, training video analysis and progress tracking."
          },
          {
            "kind": "paragraph",
            "text": "**Small print:** Plans, prices and introductory offers vary by platform, country and eligibility. [Subscription information](/subscription-information)"
          }
        ]
      },
      {
        "heading": "Crate training FAQs",
        "level": 2,
        "blocks": [],
        "faqs": [
          {
            "question": "How long does crate training take?",
            "answer": "Let your dog’s behaviour guide the pace. A dog who enters for a treat and immediately backs out can spend more time exploring with the door open. A dog who chooses to return, lies down and stays relaxed as the door moves may be ready for a brief closure. Both observations are more useful than counting how many days you’ve been practising. [Blue Cross](https://www.bluecross.org.uk/advice/dog/behaviour-and-training/how-to-crate-train-your-puppy)"
          },
          {
            "question": "Can I crate train an adult or rescue dog?",
            "answer": "Yes. Start with what your dog is comfortable doing today. If they hesitate several steps from the crate, reward a relaxed glance or approach from that distance. Their first success might be choosing to rest beside the open crate. You can build from there. [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/home/crate-training)"
          },
          {
            "question": "Can I leave my puppy in a crate while I’m at work?",
            "answer": "A closed crate is unsuitable for a full working day. Puppies need opportunities to toilet, move, play and spend time with people. For a longer absence, arrange appropriate care and a puppy-safe space with room to move. Keep closed-door training sessions brief and suited to your puppy’s comfort. [RSPCA Victoria](https://rspcavic.org/learn/crate-training-your-dog)"
          },
          {
            "question": "What if my puppy settles until I stand up?",
            "answer": "Start with the door open. While your puppy is resting, shift your weight slightly, then settle back into your chair. If they stay comfortable, try standing briefly another time. For a question about your own session, describe the exact moment to [LUX AI Coach](/features/lux-ai-coach). For example, “My puppy stays on the bed when I move my chair but follows when I stand. What smaller step could we try?”"
          }
        ]
      },
      {
        "heading": "Start your first crate training lesson",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose a quiet moment when your dog has had a toilet break and is ready for a rest. Secure the crate door open, sit nearby and see what they choose to do. Open **Crate Training** in The Puppy Pop Academy for a lesson that fits that starting point."
          },
          {
            "kind": "downloads"
          }
        ]
      }
    ],
    "seoTitle": "Puppy Crate Training Guide | The Puppy Pop Academy",
    "seoDescription": "Crate train your puppy or adult dog the reward-based way. Choose the right crate, build up time slowly and make it a calm, safe space your dog loves.",
    "source": "Training Library/Crate Training.docx"
  },
  "/training/lead-walking": {
    "title": "Loose lead walking for puppies and adult dogs",
    "opening": [
      {
        "kind": "paragraph",
        "text": "**Loose** lead walking means your dog can move with you while the lead hangs in a gentle curve.** There’s room to look around, sniff and enjoy the walk. The Puppy Pop Academy’s reward-based lead walking lessons help you teach that skill a few steps at a time, starting somewhere familiar before you take it onto the footpath."
      },
      {
        "kind": "downloads"
      }
    ],
    "sections": [
      {
        "heading": "How to teach your dog to walk on a loose lead",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "**1. Start somewhere your dog can pay attention**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Choose a quiet room or enclosed garden. Use a comfortable, well-fitted harness and a fixed-length lead suited to your dog’s size. Have a few small rewards within reach before you clip on the lead. If your puppy is still getting used to wearing a harness, give them time to feel comfortable in it before adding a walking exercise. [See RSPCA Australia’s guide to choosing walking equipment](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-equipment-should-i-use-when-teaching-my-dog-or-puppy-to-walk-on-a-leash). [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-equipment-should-i-use-when-teaching-my-dog-or-puppy-to-walk-on-a-leash)"
          },
          {
            "kind": "ordered",
            "items": [
              "**2. Reward the first few steps**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Stand with your dog beside you and enough slack in the lead for it to curve. Take one or two steps. While your dog is moving with you and the lead is still loose, praise them and offer a treat beside your leg at their mouth height."
          },
          {
            "kind": "paragraph",
            "text": "Where you give the reward matters. If you reach out in front, your dog may speed up to meet your hand. Delivering it beside you makes the position you’d like them to return to easier to find. For a small puppy, lower your hand so all four paws can stay on the ground. [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-equipment-should-i-use-when-teaching-my-dog-or-puppy-to-walk-on-a-leash)"
          },
          {
            "kind": "ordered",
            "items": [
              "**3. Pause when the lead tightens**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "In a safe practice area, stop walking as the lead becomes tight. Keep your hand steady and give your dog a moment to turn or step back towards you. Once there’s slack again, walk on together. On the next attempt, reward a loose step **before** your dog reaches the end of the lead. That gives them a chance to learn what earns both the reward and another step forward. [Read Dogs Trust’s loose lead walking guide](https://www.dogstrust.org.uk/dog-advice/training/outdoors/walking-nicely-training). [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/outdoors/walking-nicely-training)"
          },
          {
            "kind": "ordered",
            "items": [
              "**4. Give your dog a chance to sniff**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Pick a safe patch of grass your dog wants to investigate. Walk towards it together while there’s slack in the lead. When you reach it, say something simple such as “go sniff” and pause while they explore. Getting to the interesting smell can be part of the reward. [rspca.org.uk](https://www.rspca.org.uk/adviceandwelfare/pets/dogs/training/walknicely)"
          }
        ]
      },
      {
        "heading": "If your dog pulls as soon as the gate opens",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Suppose your dog can take five relaxed steps along the garden path but rushes ahead the moment you reach the gate. For your next session, choose a smaller goal: **one loose step through the gateway**."
          },
          {
            "kind": "paragraph",
            "text": "Practise at a quiet time. Reward your dog for walking beside you on the approach. Open the gate only when it’s safe, take one step together and reward again while the lead is loose. If the footpath is too busy for that first step, stay inside the gate and practise the approach. There’s value in finding the exact point your dog can manage today."
          },
          {
            "kind": "paragraph",
            "text": "If you’re unsure how to make the exercise easier, bring that detail to [LUX AI Coach](/features/lux-ai-coach). “My dog walks beside me up to the gate but pulls when I touch the latch. What could we practise before opening it?” gives you a more useful starting point than “How do I stop pulling?”"
          }
        ]
      },
      {
        "heading": "Common lead walking problems",
        "level": 3,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "What you notice",
                "What to try next"
              ],
              [
                "My dog takes the treat and immediately surges ahead.",
                "Shorten the gap between rewards. Try rewarding the very next loose step, with your hand beside your leg. Build the distance again once those first steps feel comfortable."
              ],
              [
                "My puppy sits down and won’t walk.",
                "Pause and give them time to look around or rest. Check that their walking equipment fits comfortably. If they seem tired, finish the outing and try a shorter session another time. [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/puppies/how-should-i-exercise-my-puppy)"
              ],
              [
                "My dog walks well until another dog appears.",
                "Give the other dog more space and practise where yours can still respond comfortably. If encounters regularly involve barking or lunging, a qualified reward-based trainer or behaviourist can help you plan for those situations. [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/unwanted-behaviours/reactive-dog)"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Lead walking FAQs",
        "level": 2,
        "blocks": [],
        "faqs": [
          {
            "question": "When can I start lead training my puppy?",
            "answer": "You can begin with a few steps at home once your puppy is comfortable wearing their walking equipment. A short trip across the living room gives you a chance to practise reward timing before you add the sights and sounds of the street. For other skills to work on during the first weeks together, explore [Puppy Training](/training/puppy-training). [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/puppies/how-should-i-exercise-my-puppy)"
          },
          {
            "question": "Does my dog have to walk to heel the whole time?",
            "answer": "No. For an everyday walk, look at the lead. If it hangs loosely and you can guide your dog safely, they can walk a little ahead or pause to sniff. For a narrow stretch of footpath, you can ask them to stay closer and reward that position until there’s more room."
          },
          {
            "question": "Can an adult dog learn loose lead walking?",
            "answer": "Yes. Start on a stretch where your dog can already take a few relaxed steps. Reward those steps and gradually practise closer to the place where the pulling usually begins. If you’d like help choosing a starting lesson for your dog’s experience and goals, explore [Personalised Training](/features/personalised-training)."
          },
          {
            "question": "How do I know our walks are improving?",
            "answer": "Pick a landmark. Last week, the lead might have tightened before you reached the letterbox. This week, you might reach it together with slack still in the lead. That’s a change you can see, even if the rest of the street still takes practice. Use [Progress Tracking](/features/progress-tracking) to revisit the lesson you’ve been working on."
          }
        ]
      },
      {
        "heading": "Start your first lead walking lesson",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose one short stretch for your next walk. Have a reward ready, watch for the first few steps when the lead hangs loose, and reward your dog while it still does. Open **Lead Walking** in The Puppy Pop Academy to start practising together."
          },
          {
            "kind": "downloads"
          }
        ]
      }
    ],
    "seoTitle": "Loose Lead Walking for Dogs | The Puppy Pop Academy",
    "seoDescription": "Teach your dog to walk on a loose lead with The Puppy Pop Academy. Start at home, reward the first few steps and learn what to do when your dog pulls.",
    "source": "Training Library/Lead Walking.docx"
  },
  "/training/alone-time": {
    "title": "Alone time training for puppies and adult dogs",
    "opening": [
      {
        "kind": "paragraph",
        "text": "**Alone time training helps your dog feel comfortable during short periods apart.** With The Puppy Pop Academy’s reward-based lessons, you can start with a movement your dog already handles comfortably, practise it at home and use their response to decide what to try next."
      },
      {
        "kind": "downloads"
      }
    ],
    "sections": [
      {
        "heading": "What is alone time training?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Alone time training teaches your dog that being on their own is safe, calm and even a bit boring, in the best way. You start with tiny moments apart while you're still home, then slowly build up to the school run, the shops and a day at work."
          },
          {
            "kind": "paragraph",
            "text": "It's as much about prevention as fixing problems. Research shows that dogs introduced to being left alone gradually, when they first come to live with you, are less likely to have problems later on. So the best time to start is now, whether your dog is eight weeks or eight years old."
          }
        ]
      },
      {
        "heading": "How to teach your dog to spend time alone",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "**1. Start while you’re still in the room**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Choose a quiet moment after your dog has had a toilet break and is resting somewhere familiar. Give them access to fresh water and a comfortable place to move about safely. Sit nearby as you normally would. Notice what relaxed looks like for your dog. Perhaps they stretch out on one hip, lower their chin onto their paws or quietly enjoy a familiar toy."
          },
          {
            "kind": "ordered",
            "items": [
              "**2. Make one small movement**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Stand up, put your mug on the bench and sit down again. If your dog glances up and settles back, that’s a useful starting point. If they get up to follow, let them. Next time, try something smaller, such as standing briefly beside your chair. You can quietly reward them when they settle comfortably. [rspca.org.uk](https://www.rspca.org.uk/adviceandwelfare/pets/dogs/training/leftalone)"
          },
          {
            "kind": "ordered",
            "items": [
              "**3. **Practise** stepping out of sight**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Once your dog stays comfortable as you move around the room, walk to an interior doorway. On a later attempt, step just beyond it and return straight away. Build distance, time out of sight and the movement of a closing door separately. A dog who rests while you’re visible may need a much easier exercise the first time they lose sight of you."
          },
          {
            "kind": "paragraph",
            "text": "**Aim to return while your dog is still at ease.** If they become worried, return calmly and make the next attempt shorter or easier. [Dogs Trust’s guide to introducing time alone](https://www.dogstrust.org.uk/dog-advice/training/home/time-alone) explains how to build up gradually while you’re still at home. [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/home/time-alone)"
          },
          {
            "kind": "ordered",
            "items": [
              "**4. Try a brief departure through the front door**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Practise when you have time to come straight back. Start with the part of leaving that your dog finds easy. You might put on your shoes and read at the kitchen table, or touch the door handle and return to your chair. Once those movements feel familiar, try stepping outside for a moment."
          },
          {
            "kind": "paragraph",
            "text": "If you use a home camera, watch what your dog does after you disappear. A glance at the door followed by a return to their bed gives you different information from a dog who stays rigid by the door or begins pacing. Use that observation to guide the next session."
          }
        ]
      },
      {
        "heading": "What if my puppy cries when I leave the room?",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Return calmly and check what your puppy needs. They may need a toilet break, company or an easier introduction to the space. Letting them cry until they stop can leave them frightened. When you practise again, return sooner, while they’re still comfortable. [rspca.org.uk](https://science.rspca.org.uk/en/web/rspca/adviceandwelfare/pets/dogs/behaviour/separationrelatedbehaviour)"
          },
          {
            "kind": "paragraph",
            "text": "For example, if your puppy rests while you stand in the doorway but whines when you close it, leave the door open next time. Practise appearing and disappearing briefly before adding door movement. If the crying tends to happen just after a nap, first revisit your [puppy toilet routine](/training/toilet-training)."
          }
        ]
      },
      {
        "heading": "When to get help for separation distress",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Following you from room to room, on its own, doesn’t tell you whether your dog has separation anxiety. Pay attention to the pattern when you actually leave. **Repeated howling, pacing, trembling or attempts to escape** are reasons to speak with your vet, especially if the behaviour is new or your dog could injure themselves. Your vet can assess possible causes and refer you to a qualified behaviourist if needed."
          },
          {
            "kind": "paragraph",
            "text": "While you arrange support, ask someone your dog knows and feels comfortable with to stay during unavoidable absences. For more on recognising these signs, read [RSPCA Australia’s guidance on dogs who become anxious when left home alone](https://kb.rspca.org.au/categories/companion-animals/dogs/behaviour/what-can-i-do-if-my-dog-is-anxious-when-im-not-at-home)."
          }
        ]
      },
      {
        "heading": "Why alone time matters",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Dogs are social animals, and many become anxious when they're separated from their human family. That's natural, but it doesn't have to stay that way."
          },
          {
            "kind": "bullet",
            "items": [
              "**It's more common than you might think.** UK research suggests around 8 in 10 dogs find it hard to cope when left alone, and about half show no obvious signs.",
              "**Big changes in routine can trigger it.** Spending a fortnight at home with a new puppy 24/7 and then going straight back to an eight-hour workday can be enough to cause serious separation problems.",
              "**Life changes all the time.** Back to the office, new school hours, a move or a new baby can all change how long your dog spends alone. A dog who's learned to cope handles these changes far better."
            ]
          }
        ]
      },
      {
        "heading": "Is my dog struggling when I'm out?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Signs your dog may be finding alone time hard:"
          },
          {
            "kind": "bullet",
            "items": [
              "Barking, whining or howling after you leave",
              "Chewing, scratching or digging, especially at doors and windows",
              "Toileting inside, even though they're toilet trained",
              "Pacing, panting, drooling or not settling",
              "Trying to escape from the house or yard",
              "Ignoring their food or chew toy until you come home"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Some dogs suffer quietly and just lie by the door, worried. The only way to know for sure is to see what happens when you're gone. Film your dog for the first part of an absence with your phone or a pet camera."
          },
          {
            "kind": "paragraph",
            "text": "**Boredom or anxiety?** Not every chewed shoe means separation anxiety. Some dogs entertain themselves when they're bored, while others are genuinely distressed. A video helps you tell the difference. A busy, playful dog is probably bored. A dog who's pacing, panting or crying at the door is probably worried."
          }
        ]
      },
      {
        "heading": "How to teach your dog to be home alone, step by step",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "**Teach settling first.** Reward your dog for relaxing on their bed while you're busy nearby, instead of following you from room to room. Calm, quiet praise or a treat dropped on the bed works well.",
              "**Practise** tiny moments apart at home.** Step behind a baby gate or into another room for a few seconds, then come back before your dog gets worried. Scatter some treats or give a chew as you go.",
              "**Build time and distance slowly.** Go from seconds to a minute, then to a few minutes. Mix short and longer absences so your dog doesn't learn that each one gets harder.",
              "**Take the sting out of departure cues.** Pick up your keys, put on your shoes or grab your bag, then sit back down. Your dog learns these cues don't always mean you're leaving.",
              "**Give a special \"alone time\" treat.** Offer a food-stuffed toy that lasts around 20 to 30 minutes only when you leave, and pick it up when you get back. It turns your leaving into something good.",
              "**Step outside for short trips.** Start with very short absences, like checking the letterbox or taking the bins out. A few minutes is enough to begin with.",
              "**Keep goodbyes and hellos low-key.** Use the same calm phrase each time, such as \"See you soon\". When you get home, wait until your dog is settled, then greet them calmly.",
              "**Meet their needs before you go.** Give your dog a walk or a game, a toilet break and a small meal or snack before longer absences. A tired, satisfied dog settles more easily.",
              "**Watch, then adjust.** Film your dog while you practise. Panting, pacing, yawning when they aren't tired, lip-licking, whining or toileting are signs to go back a step and go more slowly.",
              "**Build it into everyday life.** Keep some time apart in your daily routine, even on days you're home all day. This matters even more if you work from home."
            ]
          },
          {
            "kind": "paragraph",
            "text": "**Tip box:** Progress isn't always a straight line. A bad day doesn't mean you've failed: just make the next session shorter and easier. If you have to be out longer than your dog can cope with yet, ask a friend to pop in, book a dog walker or try a reputable doggy day care."
          }
        ]
      },
      {
        "heading": "How long can I leave my dog alone?",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "It depends on your dog's age, health and what they're used to. As a guide, UK welfare groups including the RSPCA, PDSA and Dogs Trust advise not routinely leaving an adult dog alone for more than about four hours. That gives them a chance to toilet, move around and spend time with people. Puppies need much shorter periods. Four hours is generally too long for a young, active puppy."
          },
          {
            "kind": "paragraph",
            "text": "If your workday is longer, plan a midday break: a dog walker, a visit from a friend or family member, or day care."
          }
        ]
      },
      {
        "heading": "Alone time by age and stage",
        "level": 2,
        "blocks": []
      },
      {
        "heading": "Puppies",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Puppyhood is the ideal time to start, because it helps stop separation anxiety from developing. From the first few days, give your puppy short, happy naps in their pen or a gated area while you're nearby. Resist spending every minute together in the first weeks and then suddenly going back to work. Build time apart into your days from the start."
          },
          {
            "kind": "paragraph",
            "text": "Young puppies also need frequent toilet breaks, so keep alone time very short at first. See our puppy training guide and toilet training guide for the full routine."
          }
        ]
      },
      {
        "heading": "Adolescent dogs",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Teenage dogs have plenty of energy and curiosity, so boredom-chewing and digging are common when they're left. Plenty of exercise, sniffing and brain games before you leave, plus a long-lasting chew, make a big difference."
          }
        ]
      },
      {
        "heading": "Adult and rescue dogs",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Rescue dogs are no more likely to develop separation-related behaviour than dogs from anywhere else. A new home is still a big change, though. Give your dog time to settle, then start alone time training gently, at step 1, even if they've been left alone before."
          }
        ]
      },
      {
        "heading": "Senior dogs",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Older dogs may need more toilet breaks, and some become more clingy or unsettled as they age. If your senior dog suddenly starts struggling when left, talk to your vet, as there may be a health cause."
          }
        ]
      },
      {
        "heading": "Separation anxiety: when it's more than a bit of whining",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A little whining for a minute or two that quickly settles is common, especially in puppies. Separation anxiety is different. It's real distress, not naughtiness or spite, and it can be a serious behavioural problem. Dogs with separation anxiety may bark or howl for long periods, destroy doors and windows, toilet inside, pace and pant constantly, or try to escape and hurt themselves."
          },
          {
            "kind": "paragraph",
            "text": "The steps on this page help prevent alone time problems and support dogs with mild worries. If your dog's distress is severe or isn't improving, get professional help."
          }
        ]
      },
      {
        "heading": "What not to do",
        "level": 3,
        "blocks": [
          {
            "kind": "bullet",
            "items": [
              "**Don't punish or tell off.** Your dog isn't getting back at you. Scolding them for mess or damage when you get home only adds to their worry and can make the problem worse.",
              "**Don't \"leave them to get used to it\".** Leaving a worried dog alone for long periods won't teach them to cope. Small, easy steps work better.",
              "**Don't count on a second dog to fix it.** Another dog may or may not help, and you could end up with two dogs struggling.",
              "**Don't shut a panicking dog in a crate.** Dogs can hurt themselves trying to escape. Use a gated room or a dog sitter instead while you train.",
              "**Skip bark collars.** Shock and citronella collars use discomfort or fear to stop barking. They don't address why your dog is distressed, and they can make anxiety worse."
            ]
          },
          {
            "kind": "paragraph",
            "text": "For help with settling and relaxation skills, see our calm behaviour training guide."
          }
        ]
      },
      {
        "heading": "When to get professional help",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "See your vet first if your dog hurts themselves, tries to escape, is distressed every time you leave, or your neighbours tell you they bark all day. Your vet can check for health problems and refer you to a behaviourist who uses reward-based methods. In severe cases, a vet may suggest medication alongside behaviour training."
          }
        ]
      },
      {
        "heading": "How The Puppy Pop Academy helps with alone time",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Alone time is built in small, steady steps, and it's easy to rush. The Puppy Pop Academy app helps you go at your dog's pace, with a clear plan, a coach to ask and a record of how far you've come."
          },
          {
            "kind": "paragraph",
            "text": "**Card 1: A plan that starts at the right step**"
          },
          {
            "kind": "paragraph",
            "text": "Tell the app about your dog's age, breed and routine, and alone time steps appear in your plan at the right pace, from a new puppy's first naps behind a baby gate to an adult dog getting ready for your return to the office."
          },
          {
            "kind": "paragraph",
            "text": "**Link: Get a **personalised** alone time plan**"
          },
          {
            "kind": "paragraph",
            "text": "**Card 2: Ask LUX when you're unsure**"
          },
          {
            "kind": "paragraph",
            "text": "Ask LUX, your AI training coach, questions like \"How do I leave my puppy without them crying?\" or \"My dog barks when I leave. What should I do?\" and get gentle, step-by-step answers. LUX will also tell you when it's time to see your vet."
          },
          {
            "kind": "paragraph",
            "text": "**Link: Ask LUX about alone time**"
          },
          {
            "kind": "paragraph",
            "text": "**Card 3: See how your dog really copes**"
          },
          {
            "kind": "paragraph",
            "text": "Many dogs struggle quietly. Film a short practice session and get feedback on it, so you can decide when your dog is ready for the next step."
          },
          {
            "kind": "paragraph",
            "text": "**Link: Film a practice session and get feedback with Video Analysis**"
          },
          {
            "kind": "paragraph",
            "text": "**Card 4: **Practise** settling at home**"
          },
          {
            "kind": "paragraph",
            "text": "Calm settling on their bed is the first step to alone time. Practise it in your lounge room with the app's camera."
          },
          {
            "kind": "paragraph",
            "text": "Link: Practise settling with Train With Camera"
          },
          {
            "kind": "paragraph",
            "text": "**Card 5: Watch the minutes add up**"
          },
          {
            "kind": "paragraph",
            "text": "Log each session and see your dog's alone time grow from seconds to minutes to hours. It's a great confidence boost for you both."
          },
          {
            "kind": "paragraph",
            "text": "**Link: Track your dog's progress**"
          },
          {
            "kind": "paragraph",
            "text": "**Premium line (under the cards):** Some features are part of Premium. See what's included in Premium."
          },
          {
            "kind": "paragraph",
            "text": "**Buttons:**"
          },
          {
            "kind": "bullet",
            "items": [
              "Download on the App Store → /download/ios?from=alone-time-app-section",
              "Get it on Google Play → /download/android?from=alone-time-app-section"
            ]
          },
          {
            "kind": "paragraph",
            "text": "**Small print under buttons:** New to the app? See how it works. The app supports your training, but it doesn't replace your vet or a qualified behaviourist for severe separation anxiety."
          }
        ]
      },
      {
        "heading": "Alone time training FAQs",
        "level": 3,
        "blocks": [],
        "faqs": [
          {
            "question": "How long can I leave my puppy alone?",
            "answer": "Plan around your puppy’s age, toilet needs and the time they’ve already shown they can spend comfortably apart. For a puppy who has just come home, the first exercise might be a moment on the other side of a doorway. If tomorrow’s appointment is longer than your puppy can currently manage, arrange familiar company for that absence. You can work on the skill separately when you have time to return. [rspca.org.uk](https://www.rspca.org.uk/adviceandwelfare/pets/dogs/training/leftalone)"
          },
          {
            "question": "Does my dog need a crate for alone time training?",
            "answer": "No. A familiar, dog-safe room with a comfortable bed can work well. If your dog already enjoys resting in an open crate, they can choose it as their resting spot. Introduce the crate itself as a separate skill through the Academy’s [Crate Training lessons](/training/crate-training)."
          },
          {
            "question": "Can I start with an adult or recently adopted dog?",
            "answer": "Yes. Begin with what you observe in your home. An adult dog might be comfortable when you go upstairs but become alert when your keys jingle. That tells you which part of the routine deserves attention. If you’re choosing between settling, crate practice and time apart, [Personalised Training](/features/personalised-training) can help you find a starting lesson."
          },
          {
            "question": "How can I tell whether training is working?",
            "answer": "Look for a change you can describe. “Yesterday my dog followed me to the kitchen. Today they lifted their head, saw me put the kettle on and went back to resting.” That observation helps you choose your next exercise. You can revisit completed lessons through [Progress Tracking](/features/progress-tracking)."
          }
        ]
      },
      {
        "heading": "Start your first alone time lesson",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose one everyday movement your dog already feels comfortable with. Open **Alone Time** in The Puppy Pop Academy and practise when you have nowhere you need to be. Being free to come straight back is what makes this first session manageable for both of you."
          },
          {
            "kind": "downloads"
          }
        ]
      }
    ],
    "seoTitle": "Alone Time Training for Dogs | The Puppy Pop Academy",
    "seoDescription": "Teach your puppy or dog to feel calm home alone with gentle, step-by-step training. Spot separation anxiety signs and get a personalised plan in the app.",
    "source": "Training Library/Alone Time.docx"
  },
  "/training/behaviour-and-calmness": {
    "title": "What does a calm dog look like?",
    "opening": [
      {
        "kind": "paragraph",
        "text": "Signs your dog is relaxed:"
      },
      {
        "kind": "bullet",
        "items": [
          "Soft, loose body and a relaxed tail"
        ]
      },
      {
        "kind": "bullet",
        "items": [
          "Soft eyes, often half-closed or blinking slowly"
        ]
      },
      {
        "kind": "bullet",
        "items": [
          "Mouth closed or gently open, with no tension around the lips"
        ]
      },
      {
        "kind": "bullet",
        "items": [
          "Lying on their side or with hips rolled over, rather than perched and ready to spring up"
        ]
      },
      {
        "kind": "bullet",
        "items": [
          "Breathing slow and even"
        ]
      },
      {
        "kind": "paragraph",
        "text": "Calm is a life skill. A dog who can settle copes better with visitors, cafés, car trips, the vet and time at home alone."
      }
    ],
    "sections": [
      {
        "heading": "Why do dogs get overexcited?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Most \"naughty\" behaviour has a simple cause. Common ones include:"
          },
          {
            "kind": "bullet",
            "items": [
              "**Unmet needs.** A dog who hasn't had enough exercise, sniffing, play, food or toilet breaks will find it hard to settle.",
              "**Overtiredness.** Puppies especially need a lot of sleep. An overtired puppy often gets more bitey, barky and wild, not sleepier, much like a toddler who's missed a nap.",
              "**Too much excitement, too often.** Non-stop fetch, rough play or a busy household can keep some dogs wound up.",
              "**Mixed messages.** If jumping up gets a cuddle from one person and a telling-off from another, your dog can't tell what's expected.",
              "**Worry or fear.** Some \"hyper\" behaviour is really stress: barking at noises, pacing or not being able to settle in new places.",
              "**Age and breed.** Puppies and adolescent dogs have more energy and less self-control, and working breeds often need more to do.",
              "**Pain or illness.** A sudden change in behaviour can have a medical cause. If you notice one, check with your vet."
            ]
          }
        ]
      },
      {
        "heading": "Reading your dog's body language",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Dogs tell us how they feel long before they bark, growl or snap. Common signs of stress or fear include:"
          },
          {
            "kind": "bullet",
            "items": [
              "Yawning when they're not tired",
              "Lip or nose licking when there's no food around",
              "Panting when they're not hot",
              "Turning their head away, or showing the whites of their eyes",
              "Ears pinned back, a low or tucked tail, a stiff or tense body",
              "Pacing, or not being able to settle"
            ]
          },
          {
            "kind": "paragraph",
            "text": "If you see these signs, your dog is asking for space. Take a break, give them some distance from whatever is worrying them, and make the next session easier."
          }
        ]
      },
      {
        "heading": "Build calm from the ground up",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Training works best when your dog's everyday needs are already met. Before you work on a settle, check the basics."
          },
          {
            "kind": "bullet",
            "items": [
              "**A steady routine.** Regular times for meals, toilet breaks, walks, play and sleep help your dog know what's coming next.",
              "**Plenty of sleep.** Puppies sleep for much of the day, and adult dogs need lots of rest too. Plan quiet nap time after play and walks, in a cosy spot away from the busiest part of the house.",
              "**The right kind of exercise.** Daily walks and play matter, but more running isn't always the answer. Endless ball throwing can leave some dogs more wound up. Mix active play with slower, sniffy walks.",
              "**Brain games and sniffing.** Scatter feeding, snuffle mats, food puzzles and lick mats let your dog use their nose and brain, which is tiring in a calm way.",
              "**Safe chewing.** Chewing is a natural, soothing behaviour. Give your dog safe chews and toys, especially while puppies are teething.",
              "**Quiet time together.** It's fine to be boring sometimes. Teach your dog that hanging out quietly while you read or watch TV is normal.",
              "**Reward calm when you see it.** Notice the moments your dog lies down quietly by themselves, and calmly drop a treat between their paws. Calm behaviour that gets rewarded happens more often."
            ]
          }
        ]
      },
      {
        "heading": "How to teach your dog to settle on a mat",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A settle (also called mat training) gives your dog a clear, portable \"chill zone\" they can relax on anywhere: at home, in the car, at the vet or at a café."
          },
          {
            "kind": "ordered",
            "items": [
              "**Choose a special mat.** Use a mat or towel that's only for training, not your dog's usual bed. Something portable, like a bathmat you can roll up, is ideal.",
              "**Start somewhere quiet.** Pick a calm room, with your treats ready, when your dog isn't too excited.",
              "**Reward interest in the mat.** Put the mat down. Say \"Yes\" and reward when your dog looks at it, moves towards it and steps onto it. Drop the treat on the mat.",
              "**Add a cue.** Once your dog is stepping onto the mat reliably, add a cue such as \"On your mat\" just before they do it.",
              "**Ask for a sit, then a drop.** Once your dog is on the mat, reward a sit, then a lie-down (drop). Lying down, especially with hips rolled to one side, is a more relaxed position.",
              "**Build time slowly.** Wait a couple of seconds, then calmly reward. Build to five seconds, then ten, and so on. Keep your voice low and your rewards calm.",
              "**Add a chew.** A long-lasting chew or stuffed food toy on the mat helps your dog stay and relax for longer.",
              "**Teach a release word.** Say \"OK\" or \"Free\" when your dog may leave the mat, so they know when the settle is over.",
              "**Let your dog choose calm.** Over time, stop prompting. Sit nearby and wait. If your dog gets up, calmly wait until they settle again before you reward. You want them to learn to relax without being asked.",
              "**Take it on the road.** Once your dog settles easily at home, add gentle distractions, then practise in new places such as the backyard, a friend's place or a quiet café, if your dog enjoys those places. If your dog can't settle, move further from the distraction or make it less exciting."
            ]
          },
          {
            "kind": "paragraph",
            "text": "**Tip box:** Keep sessions short and calm, with a few each day. Go at your dog's pace, and never use the mat as a punishment. It should always be a safe, happy place."
          }
        ]
      },
      {
        "heading": "Common behaviour problems (and what to try)",
        "level": 3,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "Problem",
                "Why it often happens",
                "What to try"
              ],
              [
                "Jumping up on people",
                "It's a natural greeting, and it gets attention",
                "Reward four paws on the floor. Scatter treats on the ground as people arrive, and keep your dog on lead with visitors while they learn. Ask everyone to respond the same way."
              ],
              [
                "Mouthing and puppy biting",
                "Normal puppy exploring and teething, often worse when bored, hungry or overtired",
                "Redirect onto a toy. If biting continues, calmly pause play. Check whether it's nap time. Most puppies grow out of it with consistent guidance."
              ],
              [
                "Evening zoomies and the \"witching hour\"",
                "Overtiredness or built-up energy",
                "Plan a sniffy walk or brain game earlier, then quiet nap time. A chew on the settle mat helps puppies wind down."
              ],
              [
                "Overexcited when visitors arrive",
                "Big excitement, and often the habit of being greeted at the door",
                "Practise the settle before guests come. Pop your dog on their mat or behind a baby gate with a chew, and let them say hello once calm."
              ],
              [
                "Barking at noises or the window",
                "Alerting, boredom or worry",
                "Block the view of busy streets, add background noise, and reward quiet. Find the trigger. Is it fear, or is your dog bored?"
              ],
              [
                "Can't settle in new places",
                "New sights and smells, or worry",
                "Bring the settle mat. Start somewhere quiet, keep visits short, and leave before your dog gets overwhelmed."
              ],
              [
                "Stealing food or objects",
                "Curiosity, boredom, or it's fun to be chased",
                "Keep tempting things out of reach. Don't chase. Swap for a treat, and teach \"leave it\""
              ]
            ]
          }
        ]
      },
      {
        "heading": "Fireworks, storms and noise fears",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Many dogs are frightened by loud noises, and in Australia, fireworks (New Year's Eve, Australia Day and local events) and summer storms are the big ones. Some panicking dogs jump fences, dig out or even push through windows."
          },
          {
            "kind": "paragraph",
            "text": "**Before the event:**"
          },
          {
            "kind": "bullet",
            "items": [
              "**Check fences, gates, microchip details and ID tags.**",
              "**Start **desensitisation** early.** Well before fireworks season, play recordings of fireworks or thunder at a very low volume while your dog is relaxed and having treats. Increase the volume only very slowly, and stop if your dog seems worried.",
              "**Talk to your vet** if your dog is very scared. There are treatment options for noise fears."
            ]
          },
          {
            "kind": "paragraph",
            "text": "**On the night:**"
          },
          {
            "kind": "bullet",
            "items": [
              "**Bring your dog inside, and stay home with them** if you can. Don't leave them outside alone.",
              "**Create a safe den:** a quiet inner room with curtains closed and their bed, plus music or the TV on to mask the noise.",
              "**Reward calm **behaviour** with treats or a favourite toy, and let your dog hide if that's what helps.",
              "**Never tether your dog or use a choke chain.** Panicking dogs can choke or injure themselves.",
              "**Don't punish fear.** It only makes it worse."
            ]
          }
        ]
      },
      {
        "heading": "What not to do",
        "level": 3,
        "blocks": [
          {
            "kind": "bullet",
            "items": [
              "**Don't punish, yell or use physical corrections.** Punishment can increase fear and stress, damage your bond and make behaviour worse.",
              "**Avoid aversive gear.** Shock collars, citronella spray collars, prong collars and check chains work through pain or fear, and they don't teach your dog what to do instead.",
              "**Don't wind your dog up and then ask for calm.** Rough play or chasing games right before bedtime or visitors make settling much harder.",
              "**Don't expect calm without the basics.** A dog who's tired, hungry, bored or needs the toilet can't learn to relax."
            ]
          },
          {
            "kind": "paragraph",
            "text": "For more on helping your dog stay settled on walks, see our lead walking guide. For calm goodbyes, see alone time training."
          }
        ]
      },
      {
        "heading": "When to get professional help",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Talk to your vet if your dog's behaviour changes suddenly, as pain or illness can be the cause. Get help from your vet, a veterinary behaviourist or a qualified reward-based trainer if your dog growls, snaps or bites, is very fearful, or you're worried about safety, especially around children."
          }
        ]
      },
      {
        "heading": "How The Puppy Pop Academy helps with calm behaviour",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Calm is built in small moments every day, and it's easier when you know what to practise next. The Puppy Pop Academy app gives you a plan, a coach to ask and a way to see your dog's progress."
          },
          {
            "kind": "paragraph",
            "text": "**Card 1: A plan for your dog's energy and stage**"
          },
          {
            "kind": "paragraph",
            "text": "Tell the app about your dog's age, breed and the behaviours you want help with, and calm-building sessions appear in your plan, from settle training for puppies to visitor manners for older dogs."
          },
          {
            "kind": "paragraph",
            "text": "**Link: Get a **personalised** calm **behaviour** plan**"
          },
          {
            "kind": "paragraph",
            "text": "**Card 2: Ask LUX in the moment**"
          },
          {
            "kind": "paragraph",
            "text": "Ask LUX, your AI training coach, questions like \"Why does my puppy go crazy every evening?\" or \"How do I stop my dog jumping on visitors?\" and get kind, step-by-step answers."
          },
          {
            "kind": "paragraph",
            "text": "Link: Ask LUX about calm behaviour"
          },
          {
            "kind": "paragraph",
            "text": "**Card 3: **Practise** the settle with the camera**"
          },
          {
            "kind": "paragraph",
            "text": "Set up your phone and practise settle sessions in your lounge room, with the app guiding you through each step."
          },
          {
            "kind": "paragraph",
            "text": "Link: Practise settling with Train With Camera"
          },
          {
            "kind": "paragraph",
            "text": "**Card 4: Spot what you might miss**"
          },
          {
            "kind": "paragraph",
            "text": "It's easy to miss a lip lick or a tense body in the moment. Film a session and get feedback on it, so you can adjust before your dog gets overwhelmed."
          },
          {
            "kind": "paragraph",
            "text": "Link: Film a session and get feedback with Video Analysis"
          },
          {
            "kind": "paragraph",
            "text": "**Card 5: See calm grow**"
          },
          {
            "kind": "paragraph",
            "text": "Log your settle sessions and watch the minutes on the mat add up. Small wins every week keep you both motivated."
          },
          {
            "kind": "paragraph",
            "text": "Link: Track your dog's progress"
          },
          {
            "kind": "paragraph",
            "text": "**Premium line (under the cards):** Some features are part of Premium. See what's included in Premium."
          },
          {
            "kind": "paragraph",
            "text": "**Buttons:**"
          },
          {
            "kind": "bullet",
            "items": [
              "Download on the App Store → /download/ios?from=calm-behaviour-app-section",
              "Get it on Google Play → /download/android?from=calm-behaviour-app-section"
            ]
          },
          {
            "kind": "paragraph",
            "text": "**Small print under buttons:** New to the app? See how it works. The app supports your training, but it doesn't replace your vet or a qualified behaviourist for aggression or severe fear."
          }
        ]
      },
      {
        "heading": "Behaviour and calmness FAQs",
        "level": 2,
        "blocks": [],
        "faqs": [
          {
            "question": "How do I calm my dog down?",
            "answer": "In the moment, lower the excitement. Stop the game, speak quietly, and give your dog something calming to do, such as a sniffy treat scatter or a chew on their settle mat. Long term, meet their needs for exercise, sniffing, play and sleep, teach a settle, and reward the calm moments you see during the day."
          },
          {
            "question": "Why is my puppy so hyper in the evening?",
            "answer": "Evening zoomies and biting are very common, and they're often a sign your puppy is overtired or has built-up energy, not that they need more play. Plan a sniffy walk or brain game earlier, then quiet time with a chew in their bed or pen."
          },
          {
            "question": "How do I teach my dog to settle?",
            "answer": "Use a special mat. Reward your dog for stepping onto it, then for sitting and lying down on it. Build up the time slowly with calm rewards, add a long-lasting chew, and teach a release word. Over time, wait for your dog to settle on their own. Then practise in new places."
          },
          {
            "question": "How do I stop my dog jumping on people?",
            "answer": "Give attention only when your dog has four paws on the ground. Scatter a few treats on the floor as people arrive, so your dog's nose goes down instead of up, and keep them on lead with visitors while they learn. Make sure everyone responds the same way, every time."
          },
          {
            "question": "Why does my puppy bite so much?",
            "answer": "Mouthing and play biting are normal for puppies. They explore with their mouths, and teething makes chewing feel good. Biting is often worse when puppies are bored, hungry or overtired. Redirect onto a toy, pause play if biting continues, and make sure they're getting enough sleep. Most puppies grow out of it with consistent guidance."
          },
          {
            "question": "How can I tell if my dog is stressed?",
            "answer": "Watch for yawning when they're not tired, lip licking, panting when they're not hot, turning their head away, showing the whites of their eyes, ears pinned back, a tucked tail or pacing. These are ways of asking for space. Take a break and reduce whatever is worrying them."
          },
          {
            "question": "How can I help my dog during fireworks or storms?",
            "answer": "Keep your dog inside, and stay with them if you can. Create a quiet den with curtains closed and music or the TV on, reward calm behaviour, and check fences and ID tags beforehand. Never tether a panicking dog or punish their fear. If your dog is very scared, talk to your vet well before the event."
          },
          {
            "question": "Does more exercise make a dog calmer?",
            "answer": "Often, but not always. Dogs need daily exercise, but very exciting games, like endless ball throwing, can leave some dogs more wound up. A mix of walks, sniffing, brain games and plenty of rest usually works better than simply more running."
          },
          {
            "question": "Do calming products work?",
            "answer": "Some products, such as pheromone diffusers or snug-fitting anxiety wraps, may help some dogs feel calmer. They work best alongside training, not instead of it. Ask your vet before using any calming supplement or medication."
          },
          {
            "question": "Should I punish my dog for bad behaviour?",
            "answer": "No. Punishment can make dogs more fearful and stressed, and it doesn't teach them what to do instead. Reward the behaviour you want, manage the situation so mistakes are less likely, and give your dog a better option, such as their settle mat or a toy."
          },
          {
            "question": "When should I get help for my dog's behaviour?",
            "answer": "If your dog growls, snaps or bites, is very fearful, or their behaviour changes suddenly, see your vet first to rule out pain or illness. Then get help from a veterinary behaviourist or a qualified reward-based trainer."
          },
          {
            "question": "Can an app help with calm behaviour?",
            "answer": "Yes. The Puppy Pop Academy app gives you a personalised plan with calm-building sessions, answers from LUX, your AI coach, camera-guided settle practice, feedback on filmed sessions and progress tracking. For aggression or severe fear, use it alongside help from your vet or a behaviourist."
          }
        ]
      },
      {
        "heading": "Start with your next quiet moment together",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose one routine you’d like to make easier. Put the mat in place before the meal starts or the visitor arrives, and practise first while the room is quiet. Open **Behaviour** & Calmness** in The Puppy Pop Academy to find your starting lesson."
          },
          {
            "kind": "downloads"
          }
        ]
      }
    ],
    "seoTitle": "Teach Your Dog to Settle at Home | The Puppy Pop Academy",
    "seoDescription": "Help your puppy or adult dog settle on a mat, relax during meals and stay comfortable around visitors with reward-based training from The Puppy Pop Academy.",
    "source": "Training Library/Behaviour & Calmness.docx"
  },
  "/premium/whats-included": {
    "title": "What’s included in Puppy Pop Premium?",
    "opening": [
      {
        "kind": "paragraph",
        "text": "Here’s how each part of the Academy fits into a training session. Before subscribing, check the Premium offer in your app for the features and any usage limits included in your plan."
      },
      {
        "kind": "downloads"
      }
    ],
    "sections": [
      {
        "heading": "Premium lessons and training tools at a glance",
        "level": 2,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "Academy feature",
                "How you can use it"
              ],
              [
                "[Personalised Training](/features/personalised-training)",
                "Get lesson recommendations based on your dog’s age, experience and goals. If your puppy is learning their name and your older dog needs help on walks, each has a different place to start."
              ],
              [
                "[Premium Academy lessons](/training)",
                "Work through additional reward-based lessons available with your plan. Browse the Training Library by topic to find the skill you want to practise."
              ],
              [
                "[LUX AI Coach](/features/lux-ai-coach)",
                "Ask a question about your own session. Tell LUX what you tried, where you practised and how your dog responded to get guidance for your next attempt."
              ],
              [
                "[Train With Camera](/features/train-with-camera)",
                "Use camera-assisted guidance while you practise. Set your phone where you and your dog are in view, then follow the exercise on screen."
              ],
              [
                "[Video Analysis](/features/video-analysis)",
                "Get feedback after practice. Submit a supported recording to revisit a moment you found difficult, such as when your dog turned away during a recall exercise."
              ],
              [
                "[Progress Tracking](/features/progress-tracking)",
                "Look back at completed lessons and training history. When you return to the app, you can see what you worked on last and decide whether to repeat it or try the next step."
              ]
            ]
          }
        ]
      },
      {
        "heading": "How Premium can help with a real training goal",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Imagine your dog walks beside you in the hallway but pulls as soon as the front gate opens. Start with a [lead walking lesson](/training/lead-walking) and practise the first few steps together."
          },
          {
            "kind": "paragraph",
            "text": "Afterwards, you have a specific question for LUX. “My dog stays beside me up to the gate, then rushes through as I open it. Which part should we practise first?” If you recorded the exercise, Video Analysis gives you a way to revisit that moment. Next time, your training history can point you back to the same lesson, so you can try the suggestion while it’s fresh."
          }
        ]
      },
      {
        "heading": "Questions about Puppy Pop Premium",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Can I use Premium without filming my dog?**"
          },
          {
            "kind": "paragraph",
            "text": "Yes. You can follow a lesson, put your phone down and practise together. You can also describe an exercise to LUX in your own words and return to your training history afterwards. The camera tools are there for sessions where you want visual guidance."
          },
          {
            "kind": "paragraph",
            "text": "**Is Premium useful for an adult dog?**"
          },
          {
            "kind": "paragraph",
            "text": "Yes. Start with something you’d like your dog to do more consistently. For an adult dog who takes their time coming in from the garden, that might be [recall training](/training/recall). If you’ve just brought a puppy home, start with [puppy training](/training/puppy-training) and choose one everyday routine to work on first."
          },
          {
            "kind": "paragraph",
            "text": "**Where can I check the price, trial and coaching limits?**"
          },
          {
            "kind": "paragraph",
            "text": "Open the Premium offer in the app to review the price, billing period and any trial available to you. If you’re choosing Premium for LUX coaching or video reviews, check the allowance for that tool before you subscribe. You can also read the Academy’s [Subscription Information](/subscription-information)."
          },
          {
            "kind": "paragraph",
            "text": "If you already subscribe and want to change or cancel your subscription, follow the guidance from the store that bills you. [Apple subscription help](https://support.apple.com/en-au/118428) · [Google Play subscription help](https://support.google.com/googleplay/answer/7018481?hl=en)."
          }
        ]
      },
      {
        "heading": "Choose Premium around your dog’s next lesson",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "What would make tomorrow a little easier with your dog? Pick one goal, open The Puppy Pop Academy and explore the Premium options for that skill."
          },
          {
            "kind": "downloads"
          }
        ]
      }
    ],
    "seoTitle": "What’s Included in Premium? | The Puppy Pop Academy",
    "seoDescription": "Explore Puppy Pop Premium’s personalised dog training, LUX AI coaching, camera guidance, video analysis and progress tracking. See what fits your dog’s goals.",
    "source": "Premium/What’s included.docx"
  },
  "/premium/benefits": {
    "title": "Puppy Pop Premium benefits for everyday dog training",
    "opening": [
      {
        "kind": "paragraph",
        "text": "Puppy Pop Premium helps you work towards everyday goals like this. You can choose a lesson that fits your dog, ask LUX AI Coach about the part that’s proving tricky and pick up the same exercise next time with a clearer idea of what to try."
      },
      {
        "kind": "paragraph",
        "text": "[See what’s included in Puppy Pop Premium](/premium/whats-included)"
      }
    ],
    "sections": [
      {
        "heading": "Why a plan beats piecing it together",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Most owners start with the best intentions, then hit a wall. A video for toilet training, a forum thread about biting, a friend's tip for pulling on the lead, and none of it fits together. Advice clashes, and it's hard to know what to work on next."
          },
          {
            "kind": "paragraph",
            "text": "Premium replaces that guesswork with one clear plan for your dog. You know what to practise today, why it matters and what comes next. For puppies, timing matters too: the first three months of life are the most important time for socialisation, so a plan helps you make the most of those early weeks."
          }
        ]
      },
      {
        "heading": "Know what to practise next",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Two dogs can have the same goal and need different starting points. A puppy who has never used a mat might begin by stepping onto it for a reward. An adult dog who already settles there might be ready to practise while someone moves around the kitchen."
          },
          {
            "kind": "paragraph",
            "text": "With [Personalised Training](/features/personalised-training), your dog’s age, experience and goals help shape the lessons suggested to you. When you have a few minutes before dinner, you can spend them practising a step your dog is ready for."
          },
          {
            "kind": "paragraph",
            "text": "**Get help with the moment a lesson gets tricky**"
          },
          {
            "kind": "paragraph",
            "text": "Sometimes you understand the instructions and still have a question that only comes up when you try them with your dog."
          },
          {
            "kind": "paragraph",
            "text": "“My dog stays on the mat while I stand beside it, then follows me as soon as I pull out my chair. What could I make easier?”"
          },
          {
            "kind": "paragraph",
            "text": "That’s a question you can take to [LUX AI Coach](/features/lux-ai-coach). Describe what happened while it’s fresh in your mind. You can then choose one suggestion to try, repeat the exercise and see how your dog responds."
          },
          {
            "kind": "paragraph",
            "text": "**Notice small details you can change**"
          },
          {
            "kind": "paragraph",
            "text": "Did your dog stand up before you offered the treat, or did they have to stand to reach it? That difference is easy to miss when you’re the person holding the reward."
          },
          {
            "kind": "paragraph",
            "text": "[Train With Camera](/features/train-with-camera) offers guidance while you practise. If you’ve already filmed the exercise, [Video Analysis](/features/video-analysis) lets you revisit that moment afterwards. You might spot one simple adjustment, such as bringing the treat within reach while your dog is still settled. For more on why timing matters, read [RSPCA Australia’s guide to reward-based dog training](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-is-reward-based-dog-training-and-why-does-the-rspca-support-it). [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/training/what-is-reward-based-dog-training-and-why-does-the-rspca-support-it)"
          },
          {
            "kind": "paragraph",
            "text": "**Pick up where you left off after a busy week**"
          },
          {
            "kind": "paragraph",
            "text": "When a few days pass between sessions, [Progress Tracking](/features/progress-tracking) helps you find the lesson you last worked on. Come back to it and look for one change you can see in your dog."
          },
          {
            "kind": "paragraph",
            "text": "Perhaps last time you had to stand beside the mat. Today you managed to pull out your chair and sit down while your dog stayed put. Staying through a whole meal may still be a work in progress, but you know which step is getting easier."
          }
        ]
      },
      {
        "heading": "Eight benefits of Premium",
        "level": 2,
        "blocks": []
      },
      {
        "heading": "1. You always know what to do next",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "No more guessing which skill to work on or which advice to trust. Your plan sets out today's session and what comes next, based on your dog's age, breed and goals."
          },
          {
            "kind": "paragraph",
            "text": "Powered by: Personalised Training"
          }
        ]
      },
      {
        "heading": "2. Help the moment you're stuck",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Puppy biting at 9pm? Pulling on the footpath? Ask LUX, your AI training coach, and get kind, step-by-step answers in plain English, without waiting for a trainer to call back."
          },
          {
            "kind": "paragraph",
            "text": "Powered by: LUX AI Coach"
          }
        ]
      },
      {
        "heading": "3. See what you might be missing",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A late treat, a tight lead or a stressed lip lick is easy to miss in the moment. Film a session and get feedback, so small fixes make a big difference."
          },
          {
            "kind": "paragraph",
            "text": "Powered by: Video Analysis"
          }
        ]
      },
      {
        "heading": "4. Motivation that keeps you going",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Progress is easy to forget when training feels slow. Logging sessions shows how far you and your dog have come, which keeps you both on track."
          },
          {
            "kind": "paragraph",
            "text": "Powered by: Progress Tracking"
          }
        ]
      },
      {
        "heading": "5. Train at home, on your schedule",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Keep training going between puppy school or classes, with no need to travel for every lesson. Practise in your lounge room, backyard or on your usual walk, whenever it suits you."
          },
          {
            "kind": "paragraph",
            "text": "Powered by: Train With Camera"
          }
        ]
      },
      {
        "heading": "6. Every topic in one place",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Puppy basics, toilet and crate training, recall, lead walking, alone time and calm behaviour, all in one app and one plan, using one consistent approach."
          },
          {
            "kind": "paragraph",
            "text": "Powered by: The Training Library"
          }
        ]
      },
      {
        "heading": "7. A happier, more confident dog",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Reward-based training builds trust. Your dog learns that working with you is fun, which makes every new skill easier to teach."
          },
          {
            "kind": "paragraph",
            "text": "Powered by: kind, reward-based methods in every lesson"
          }
        ]
      },
      {
        "heading": "8. A more confident you",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "When you understand why your dog does what they do, and what to do about it, dog ownership feels calmer and much more enjoyable."
          },
          {
            "kind": "paragraph",
            "text": "Powered by: the whole Premium plan"
          },
          {
            "kind": "paragraph",
            "text": "**Link under the grid:** Want the full feature list? See what's included in Premium"
          }
        ]
      },
      {
        "heading": "Benefits for every stage and situation",
        "level": 3,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "You have...",
                "How Premium helps",
                "Start here"
              ],
              [
                "A new puppy",
                "A clear routine from day one: first nights, toilet training, mouthing, settling and early socialisation, in the right order.",
                "Puppy training"
              ],
              [
                "A teenage dog who's \"forgotten\" everything",
                "A reset plan for adolescence, with tips for pulling, jumping up and selective hearing.",
                "Lead walking"
              ],
              [
                "An adult or rescue dog",
                "A gentle start that builds trust, at your dog's pace, even if they've learned some habits you'd like to change.",
                "Behaviour & calmness"
              ],
              [
                "A busy household",
                "Short sessions that slot into the school run, work-from-home days and weekends, with everyone following the same plan.",
                "How it works"
              ],
              [
                "A first dog",
                "Plain-English explanations of why your dog does what they do, so you feel confident, not overwhelmed.",
                "Training Library"
              ],
              [
                "One specific problem",
                "A focused plan for the thing that's bothering you most, from alone time to recall.",
                "Alone time · Recall"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Is Puppy Pop Premium right for you?",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**I already use the Training Library. What would Premium add?**"
          },
          {
            "kind": "paragraph",
            "text": "The [Training Library](/training) is a good place to look up a skill such as [recall](/training/recall) or [lead walking](/training/lead-walking). Premium is worth considering when you want help applying a lesson to **your dog’s response**. If your dog comes when called in the hallway but stops halfway across the garden, you can take that specific situation to LUX or review a recording of the attempt."
          },
          {
            "kind": "paragraph",
            "text": "**Can I get value from Premium if I only have a few minutes?**"
          },
          {
            "kind": "paragraph",
            "text": "Yes. Choose one part of a lesson that fits something you already do. Before a walk, for example, you could practise clipping on the lead while your dog stands calmly. That gives you one useful thing to repeat the next time you head out. [Dogs Trust’s training guide](https://www.dogstrust.org.uk/dog-advice/training/techniques/top-ten-dog-training-tips) also recommends short sessions focused on one behaviour at a time. [Dogs Trust](https://www.dogstrust.org.uk/dog-advice/training/techniques/top-ten-dog-training-tips)"
          }
        ]
      },
      {
        "heading": "Premium benefits FAQs",
        "level": 2,
        "blocks": [],
        "faqs": [
          {
            "question": "Is The Puppy Pop Academy Premium worth it?",
            "answer": "For most owners who want a clear plan and help along the way, yes. Premium gives you a personalised training plan, coaching from LUX, feedback on filmed sessions and progress tracking, all using kind, reward-based methods. It's especially useful if you're juggling a busy life or working on everyday problems like biting, pulling or toilet training."
          },
          {
            "question": "What are the main benefits of Premium?",
            "answer": "Less guesswork, because you always know what to practise next. Help when you're stuck, from LUX. Feedback that helps you spot small mistakes, from Video Analysis. Motivation, because you can see your progress. Plus every training topic in one place, with one consistent, reward-based approach."
          },
          {
            "question": "How quickly will I see results?",
            "answer": "Every dog is different. Age, breed, history and the skill you're working on all make a difference, so we don't promise a timeframe. You may notice small wins early on, such as a calmer settle or a faster recall indoors. Bigger habits, such as loose lead walking, usually take weeks to months of steady practice."
          },
          {
            "question": "Will Premium work for my older or rescue dog?",
            "answer": "Yes. Dogs can learn at any age. Your plan starts at your dog's level and goes at their pace, which suits rescue dogs settling into a new home. For serious fear or aggression, use the app alongside help from your vet or a qualified behaviourist."
          },
          {
            "question": "Can Premium replace puppy school or a dog trainer?",
            "answer": "Not entirely, and it isn't meant to. Puppy school gives your puppy safe social experiences with other puppies and people, and a trainer can see your dog in person. Premium helps you practise at home between classes, keeps everyone in the family on the same page, and gives you support any time."
          },
          {
            "question": "Is Premium good for first-time dog owners?",
            "answer": "Yes. Premium explains why your dog does what they do, not just what to do about it, so you build confidence as you go. LUX is there for the \"Is this normal?\" questions that come up with a first dog."
          },
          {
            "question": "What if Premium isn't right for me?",
            "answer": "You can cancel anytime in your App Store or Google Play settings. You keep Premium until the end of the period you've paid for, and you won't be charged again. See Subscription information for the details."
          },
          {
            "question": "Is the training kind to my dog?",
            "answer": "Yes. Every lesson uses reward-based methods, with no punishment, shouting or aversive equipment. Research links punishment-based training to more stress and more problem behaviours, while reward-based training supports your dog's wellbeing and your bond."
          }
        ]
      },
      {
        "heading": "Choose the Premium support you’ll use",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Think about where you’d most like help. Is it choosing your next lesson, asking a question after practice or seeing a tricky moment again on video? Open The Puppy Pop Academy and check the Premium offer for the tools you want, any usage limits and the price for your plan. You can also review the Academy’s [Subscription Information](/subscription-information)."
          },
          {
            "kind": "downloads"
          }
        ]
      }
    ],
    "seoTitle": "Premium Benefits for Your Dog | The Puppy Pop Academy",
    "seoDescription": "See how Premium helps you train your dog with confidence: a personalised plan, LUX AI coaching, video feedback and progress you can see. Kind, reward-based.",
    "source": "Premium/Premium Benefits.docx"
  },
  "/premium/free-trial": {
    "title": "Can I try Puppy Pop Premium free for 3 days?",
    "opening": [
      {
        "kind": "paragraph",
        "text": "If your purchase screen shows **3 days free**, check the first payment date and monthly renewal price before you confirm. An auto-renewing trial becomes a paid subscription at the price shown unless you cancel by your store’s deadline. [developer.apple.com](https://developer.apple.com/app-store/subscriptions/)"
      },
      {
        "kind": "downloads"
      }
    ],
    "sections": [
      {
        "heading": "Compare Puppy Pop Premium plans",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "The prices below are **indicative proposals**. Check the in-app purchase screen for the actual price, currency, plan availability and terms in your region."
          },
          {
            "kind": "table",
            "rows": [
              [
                "Premium plan",
                "Proposed billing",
                "Monthly equivalent",
                "Free trial"
              ],
              [
                "Weekly Access",
                "$4.99 every 7 days",
                "About $21.62",
                "Check the offer in your app"
              ],
              [
                "Monthly Membership",
                "$14.99 per month",
                "$14.99",
                "A 3-day trial may be available to eligible accounts"
              ],
              [
                "Annual Membership",
                "$99.99 billed annually",
                "About $8.33",
                "Check the offer in your app"
              ]
            ]
          },
          {
            "kind": "paragraph",
            "text": "If you’re choosing a plan for a particular tool, such as LUX AI coaching or video analysis, check that your offer includes it and review any usage limits. [See what’s included in Puppy Pop Premium](/premium/whats-included)."
          }
        ]
      },
      {
        "heading": "How do I know I’m starting a free trial?",
        "level": 3,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "Open **Premium** in The Puppy Pop Academy and select **Monthly Membership**.",
              "Read the App Store or Google Play confirmation screen. Look for the free period, the amount due today, the first billing date and the recurring monthly price in your currency.",
              "Confirm the offer if the terms suit you. **If the screen shows a payment due today and no free period, accepting it starts a paid membership.**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "You can review the Academy’s [Subscription Information](/subscription-information) before deciding."
          }
        ]
      },
      {
        "heading": "What should I try with my dog?",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose one question you’d like Premium to help you answer. For example, perhaps your puppy walks into their open crate for a treat and comes straight back out. Start with the Academy’s [crate training guide](/training/crate-training). If your trial includes [LUX AI Coach](/features/lux-ai-coach), ask “My puppy is happy to step inside the crate. What should I reward next while the door stays open?”"
          },
          {
            "kind": "paragraph",
            "text": "Try the suggestion during your next practice. You’ll have a concrete way to judge whether the coaching is worth keeping. Did it help you decide what to do when you were there with your puppy?"
          }
        ]
      },
      {
        "heading": "How do I cancel before the first payment?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Cancel through the store account you used to start the trial."
          },
          {
            "kind": "bullet",
            "items": [
              "**Apple App Store.** Apple advises cancelling **at least 24 hours before the trial ends**. On your iPhone, open **Settings → your name → Subscriptions**, select The Puppy Pop Academy and choose the cancellation option. [Apple’s cancellation instructions](https://support.apple.com/en-au/118428). [support.apple.com](https://support.apple.com/en-au/118428)",
              "**Google Play.** Cancel **before the trial expires** to avoid the first subscription charge. Open **Subscriptions** in Google Play, select The Puppy Pop Academy, choose **Cancel subscription** and follow the prompts. [Google Play’s cancellation instructions](https://support.google.com/googleplay/answer/7018481?hl=en-AU). [Google Play Help](https://support.google.com/googleplay/answer/2476088?hl=en-AU)"
            ]
          },
          {
            "kind": "paragraph",
            "text": "If you’ve accepted an offer and need help accessing Premium, **Academy contact channel pending**."
          }
        ]
      }
    ],
    "seoTitle": "Puppy Pop Premium Free Trial | Monthly Plan & Pricing",
    "seoDescription": "Check whether you can try Puppy Pop Premium free for 3 days on Monthly Membership. Compare proposed plan prices, check eligibility and see how renewal works.",
    "source": "Premium/Free Trial.docx"
  },
  "/subscription-information": {
    "title": "Puppy Pop Premium subscription information",
    "opening": [
      {
        "kind": "paragraph",
        "text": "Already a member? Go straight to manage or cancel your subscription."
      }
    ],
    "sections": [
      {
        "heading": "Compare Puppy Pop Premium plans",
        "level": 3,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "Membership",
                "How often you’re billed",
                "Trial availability"
              ],
              [
                "Weekly Access",
                "Every 7 days",
                "Check the offer for this plan in your app store."
              ],
              [
                "Monthly Membership",
                "Once a month",
                "A 3-day free trial may be available if your store offers it and your account is eligible."
              ],
              [
                "Annual Membership",
                "Once a year, in one payment",
                "Check the offer for this plan in your app store."
              ]
            ]
          },
          {
            "kind": "paragraph",
            "text": "When comparing Monthly and Annual Membership, look at the **total due per renewal**. If your store shows a monthly equivalent for Annual Membership, the full annual amount is what you pay when the plan is billed."
          },
          {
            "kind": "paragraph",
            "text": "If you’re joining for a particular feature, such as LUX AI Coach or Video Analysis, check that your offer includes it and review any usage limits. [See what’s included in Puppy Pop Premium](/premium/whats-included)."
          },
          {
            "kind": "downloads"
          }
        ]
      },
      {
        "heading": "Your subscription at a glance",
        "level": 2,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "",
                ""
              ],
              [
                "What it is",
                "Premium is an auto-renewing subscription to The Puppy Pop Academy app"
              ],
              [
                "Who bills you",
                "Apple (App Store) or Google (Google Play), depending on where you subscribed. The Puppy Pop Academy never sees your card details."
              ],
              [
                "Plans",
                "Weekly $4.99 · Monthly $14.99 · Annual $99.99"
              ],
              [
                "Free trial",
                "3 days on the Monthly plan, for eligible new subscribers, where your store offers it"
              ],
              [
                "Renewal",
                "Automatic at the end of each billing period, until you cancel"
              ],
              [
                "Cancel",
                "Anytime, in your App Store or Google Play subscription settings. Deleting the app doesn't cancel."
              ],
              [
                "After cancelling",
                "You keep Premium until the end of the period you've paid for"
              ],
              [
                "Refunds",
                "Handled by Apple or Google, under their policies and the law"
              ],
              [
                "Help",
                "sales@thepuppypop.com.au"
              ],
              [
                "Operated by",
                "The Puppy Pop Academy Pty Ltd"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Premium plans and prices",
        "level": 2,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "",
                "Weekly Access",
                "Monthly Membership",
                "Annual Membership"
              ],
              [
                "Price",
                "$4.99 per week",
                "$14.99 per month",
                "$99.99 per year"
              ],
              [
                "Works out at",
                "About $21.62 a month",
                "$14.99 a month",
                "About $8.33 a month"
              ],
              [
                "Billed",
                "Every 7 days",
                "Every month",
                "Once a year"
              ],
              [
                "Free trial",
                "3 days, for eligible new subscribers",
                "3 days, for eligible new subscribers",
                "3 days, for eligible new subscribers"
              ],
              [
                "Renews",
                "Automatically every week",
                "Automatically every month",
                "Automatically every year"
              ]
            ]
          }
        ]
      },
      {
        "heading": "When will I be charged?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Your store’s purchase screen shows the amount due when you subscribe and the price for each billing period. An auto-renewing subscription continues on the schedule you accept until you cancel. If you start a free trial, the first paid period begins when the trial ends unless you cancel by your store’s deadline. [Check Puppy Pop Premium free trial details](/premium/free-trial). [Apple Developer](https://developer.apple.com/app-store/subscriptions/)"
          }
        ]
      },
      {
        "heading": "Manage or cancel your subscription",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Use the store account shown on your purchase receipt, even if you’ve since changed phones."
          },
          {
            "kind": "bullet",
            "items": [
              "**If Apple billed you**, open **Settings → your name → Subscriptions** on your iPhone. Select The Puppy Pop Academy and choose **Cancel Subscription** to stop renewal. Apple advises cancelling a trial at least 24 hours before it ends. [Apple subscription help](https://support.apple.com/118428). [support.apple.com](https://support.apple.com/en-us/118428)",
              "**If Google Play billed you**, open **Subscriptions** in Google Play, select The Puppy Pop Academy and choose **Cancel subscription**. To avoid the first paid charge on a trial, cancel before the trial expires. [Google Play subscription help](https://support.google.com/googleplay/answer/7018481). [Google Play Help](https://support.google.com/googleplay/answer/7018481)"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Removing the app from your phone leaves an active store subscription in place. You can still use the steps above to stop renewal after uninstalling the app. [support.apple.com](https://support.apple.com/en-us/101550)"
          }
        ]
      }
    ],
    "seoTitle": "Puppy Pop Premium Subscription Plans, Pricing & Billing",
    "seoDescription": "Compare Puppy Pop Premium plans and trial terms. Learn how to check your renewal date, change plans, cancel or request a refund through Apple or Google Play.",
    "source": "Premium/Subscription Information.docx"
  },
  "/premium/resources": {
    "title": "Puppy Pop Premium resources",
    "opening": [],
    "sections": [
      {
        "heading": "Find a lesson for an everyday training goal",
        "level": 3,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "What you’d like to work on",
                "Where to start"
              ],
              [
                "Choose the first skills to practise with a puppy who’s just come home",
                "[Puppy Training](/training/puppy-training)"
              ],
              [
                "Build a toilet routine around waking, eating and play",
                "[Toilet Training](/training/toilet-training)"
              ],
              [
                "Help your dog feel comfortable stepping into an open crate",
                "[Crate Training](/training/crate-training)"
              ],
              [
                "Introduce short periods apart at a pace your dog can handle",
                "[Alone Time](/training/alone-time)"
              ],
              [
                "Practise coming back when called, starting somewhere familiar",
                "[Recall Training](/training/recall)"
              ],
              [
                "Work on the first few steps of a walk before the lead pulls tight",
                "[Lead Walking](/training/lead-walking)"
              ],
              [
                "Help your dog settle when play ends or the household gets busy",
                "[Behaviour & Calmness](/training/behaviour-and-calmness)"
              ]
            ]
          },
          {
            "kind": "paragraph",
            "text": "For the full list of topics, browse the [Training Library](/training). For articles to read between sessions, explore the [Academy Guides](/guides)."
          }
        ]
      },
      {
        "heading": "Choose the right tool for your training session",
        "level": 2,
        "blocks": [
          {
            "kind": "bullet",
            "items": [
              "**When you’re deciding what to **practise**, [Personalised Training](/features/personalised-training) explains how your dog’s age, experience and goals shape lesson recommendations.",
              "**When you want guidance during an exercise**, the [Train With Camera guide](/features/train-with-camera) shows how camera-assisted practice works.",
              "**When you’ve already filmed a session**, [Video Analysis](/features/video-analysis) explains how to review supported footage. This can help when you want another look at the moment your dog responded to a cue.",
              "**When you’re returning after a break**, [Progress Tracking](/features/progress-tracking) shows how to find a lesson you’ve worked through and decide where to pick up."
            ]
          }
        ]
      },
      {
        "heading": "A training note you can copy for LUX AI Coach",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A specific detail gives [LUX AI Coach](/features/lux-ai-coach) more to work with. After practice, try filling in this short note."
          },
          {
            "kind": "paragraph",
            "text": "We practised [skill] in [place]. When I [describe what you did], my dog [describe what happened]. What’s one change I could try next time?"
          },
          {
            "kind": "paragraph",
            "text": "For example: “We practised loose lead walking in our hallway. My dog walked beside me for three steps, then pulled towards a neighbour’s door when it opened. Where should we practise next?”"
          }
        ]
      },
      {
        "heading": "Independent resources for dog owners",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Choosing food rewards for practice.** If you use treats across several short sessions, it helps to know how they fit into your dog’s daily food intake. The World Small Animal Veterinary Association has a guide for owners on choosing and using treats. [Read Feeding Treats to Your Dog (PDF)](https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-dog-v2.pdf). [wsava.org](https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-dog-v2.pdf)"
          },
          {
            "kind": "paragraph",
            "text": "**Finding one-to-one training support.** The International Association of Animal Behavior Consultants has a directory of certified professionals. Select **Dog**, choose your country and enter your location to find a consultant or trainer. [Search the IAABC directory](https://iaabc.org/certs/members). [iaabc.org](https://iaabc.org/certs/members)"
          }
        ]
      },
      {
        "heading": "Premium membership help",
        "level": 2,
        "blocks": [
          {
            "kind": "bullet",
            "items": [
              "**Choosing a membership?** Review [What’s Included in Premium](/premium/whats-included) and [Premium Benefits](/premium/benefits). Your in-app offer shows which tools are available with your plan and any usage limits.",
              "**Looking for a trial or your next billing date?** Visit [Free Trial](/premium/free-trial) to check offer eligibility or [Subscription Information](/subscription-information) for billing periods, renewals and cancellation instructions.",
              "**Need help with the app?** Check the [Academy FAQs](/faqs). If a feature you expected to use is locked, tell the **Academy contact channel pending** which feature you opened and what appeared on screen."
            ]
          },
          {
            "kind": "paragraph",
            "text": "To manage a subscription directly with the store that billed you, use [Apple subscription help](https://support.apple.com/118428) or [Google Play subscription help](https://support.google.com/googleplay/answer/7018481). [support.apple.com](https://support.apple.com/en-us/118428)"
          }
        ]
      },
      {
        "heading": "Start your next lesson",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose one thing you’d like to practise the next time you and your dog are together. If you’re new to the app, see [how The Puppy Pop Academy works](/how-it-works), from introducing your dog to choosing a first lesson."
          },
          {
            "kind": "downloads"
          },
          {
            "kind": "paragraph",
            "text": "Place **Resources** under **Premium** at the proposed /premium/resources URL. Give the membership help heading the ID premium-membership-help so the introduction links directly to it. I couldn’t verify the live Resources page or the proposed /training/behaviour-and-calmness destination. Confirm both routes before launch and test the two /go/ download redirects for supported countries."
          }
        ]
      }
    ],
    "seoTitle": "Puppy Pop Premium Resources | Dog Training Guides & App Help",
    "seoDescription": "Find a dog training lesson, get help with LUX AI Coach and camera tools, or manage your Puppy Pop Premium membership. Explore Academy guides and support.",
    "source": "Premium/Resources.docx"
  },
  "/meet-lux": {
    "title": "Meet LUX: Your AI Dog Training Coach",
    "opening": [
      {
        "kind": "paragraph",
        "text": "Dog training questions don't keep office hours. They pop up at 6 am when your puppy has had another accident, halfway through a walk when your dog spots a cat, or late at night when nobody's settling. LUX is there for those moments, so you're never left guessing."
      },
      {
        "kind": "bullet",
        "items": [
          "[Download on the App Store](/go/app-store)"
        ]
      },
      {
        "kind": "bullet",
        "items": [
          "[Get it on Google Play](/go/google-play)"
        ]
      }
    ],
    "sections": [
      {
        "heading": "What is LUX?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "LUX is the friendly AI coach built into [The Puppy Pop Academy](/how-it-works). Think of LUX as a patient training buddy in your pocket: you describe what's happening, and LUX helps you understand why your dog is doing it and what to try next."
          },
          {
            "kind": "paragraph",
            "text": "Every answer follows the Academy's [training philosophy](/training-philosophy): kind, reward-based methods, small steps and no harsh tools. LUX works alongside your [personalised training plan](/features/personalised-training), so you can follow your plan day to day and turn to LUX whenever a question comes up."
          }
        ]
      },
      {
        "heading": "What you can ask LUX",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "You can ask LUX about almost any everyday training challenge. Here are a few questions owners often start with:"
          },
          {
            "kind": "bullet",
            "items": [
              "**Puppy life:** \"How do I stop my puppy biting my hands?\" or \"How can I help my puppy settle at night?\"",
              "**Toilet and crate training:** \"Why does my puppy keep having accidents inside?\" or \"How do I make the crate feel safe?\"",
              "**Walks and recall:** \"Why does my dog pull on the lead?\" or \"How do I get my dog to come back at the park?\"",
              "**Manners at home:** \"How do I stop my dog jumping on visitors?\" or \"Why does my dog bark at the window?\"",
              "**Alone time:** \"How can I help my dog cope when I leave for work?\"",
              "**Making training fun:** \"What games can I play to tire out my dog on a rainy day?\""
            ]
          }
        ]
      },
      {
        "heading": "How LUX helps",
        "level": 2,
        "blocks": [
          {
            "kind": "bullet",
            "items": [
              "**Plain language.** No jargon, just clear explanations you can act on straight away.",
              "**Step by step.** LUX breaks its answer into small, manageable steps, so you know exactly what to do first.",
              "**Kind methods only.** LUX's answers follow reward-based training, the approach supported by veterinary behaviour experts such as the [American Veterinary Society of Animal Behavior](https://avsab.org/resources/position-statements/).",
              "**Any time of day.** Ask before breakfast, during a walk or after the kids are in bed.",
              "**Health comes first.** If anything sounds like a health problem, talk to your vet before you train."
            ]
          }
        ]
      },
      {
        "heading": "How to get the best answers from LUX",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "LUX gives better answers when it knows more. Try these tips:"
          },
          {
            "kind": "ordered",
            "items": [
              "**Share the basics.** Mention your dog's age, breed or size, and how long you've had them.",
              "**Describe what happens.** When does the behaviour start, where are you, and what does your dog do?",
              "**Say what you've tried.** That way LUX can suggest something new rather than repeat it.",
              "**Ask about one problem at a time.** You'll get a clearer, more focused plan.",
              "**Follow up.** If a step doesn't work, tell LUX what happened and ask what to change.",
              "**Give it a few days.** New skills take repetition, so practise little and often before you decide something isn't working."
            ]
          }
        ]
      },
      {
        "heading": "What LUX can't do",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "LUX is a helpful coach, but it's important to know where its job ends:"
          },
          {
            "kind": "bullet",
            "items": [
              "**LUX isn't a vet.** It can't examine, diagnose or treat your dog. If your dog seems unwell, in pain or suddenly behaves differently, contact your vet.",
              "**LUX isn't for emergencies.** If your dog has eaten something poisonous or is injured, call your vet or nearest emergency vet straight away. Our [FAQs](/faqs) list animal poison helplines for several countries.",
              "**Some problems need hands-on help.** Aggression, serious anxiety or panic when left alone are best handled with your vet and a qualified behaviour professional. LUX can support you along the way, but it can't replace them.",
              "**LUX can make mistakes.** Like any AI, LUX can sometimes get things wrong. Use your own judgement, and if an answer ever doesn't sound kind or safe, don't use it and let us know.",
              "**Usage isn't unlimited.** AI features have usage allowances. See [what's included in Premium](/premium/whats-included)."
            ]
          },
          {
            "kind": "paragraph",
            "text": "**LUX and the rest of the app**"
          },
          {
            "kind": "paragraph",
            "text": "LUX is one part of The Puppy Pop Academy, and it works best alongside the app's other features:"
          },
          {
            "kind": "bullet",
            "items": [
              "[Personalised Training](/features/personalised-training)**:** your step-by-step plan, built around your dog's age, breed, routine and goals.",
              "[Train With Camera](/features/train-with-camera)** and **[Video Analysis](/features/video-analysis)**:** use your phone's camera to train and get feedback on clips of your dog's sessions.",
              "[Progress Tracking](/features/progress-tracking)**:** log every session and see how far you've come.",
              "[The Training Library](/training)**:** lessons on core skills like [recall](/training/recall), [lead walking](/training/lead-walking) and [toilet training](/training/toilet-training)."
            ]
          },
          {
            "kind": "paragraph",
            "text": "A simple way to use them together: follow your plan each day, ask LUX when you get stuck, film a session when you want feedback, and check your progress at the end of the week."
          },
          {
            "kind": "paragraph",
            "text": "**LUX and your privacy**"
          },
          {
            "kind": "paragraph",
            "text": "Like the app's other AI features, LUX uses Google Gemini to understand your questions and write its answers. You don't need to share personal details such as your address or phone number to get good help, so leave them out of your questions. You can read how we handle your information in our **Privacy Policy publication details pending**."
          }
        ]
      },
      {
        "heading": "Meet LUX: quick answers",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Is LUX a real person?**"
          },
          {
            "kind": "paragraph",
            "text": "No. LUX is an AI training coach built into The Puppy Pop Academy app. There's a real team behind the app, though, and you can always email us at [sales@thepuppypop.com.au](mailto:sales@thepuppypop.com.au) if you need help."
          },
          {
            "kind": "paragraph",
            "text": "**Will LUX ever suggest harsh training methods?**"
          },
          {
            "kind": "paragraph",
            "text": "LUX follows our kind, reward-based approach, so it shouldn't. If an answer ever suggests punishment or tools like prong, choke or shock collars, don't use it, and please let us know so we can fix it."
          },
          {
            "kind": "paragraph",
            "text": "**Can LUX help with an older or rescue dog?**"
          },
          {
            "kind": "paragraph",
            "text": "Yes. Dogs can learn at any age, and LUX can help with everyday training for puppies, teenage dogs, adult dogs and rescues. For serious fear or aggression, start with your vet."
          },
          {
            "kind": "paragraph",
            "text": "**Does LUX work wherever I live?**"
          },
          {
            "kind": "paragraph",
            "text": "Yes. Reward-based training works the same way for dogs everywhere, so LUX can help wherever you are. Just follow your local rules on leads, off-lead areas and dog registration."
          },
          {
            "kind": "paragraph",
            "text": "**How is LUX different from searching online?**"
          },
          {
            "kind": "paragraph",
            "text": "A web search gives you lots of general articles, often with conflicting advice. LUX answers your specific question, follows one consistent reward-based approach, and lets you ask follow-up questions until the plan makes sense for your dog."
          }
        ]
      },
      {
        "heading": "Ask LUX your first question",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Download The Puppy Pop Academy, tell us about your dog and ask LUX anything."
          },
          {
            "kind": "bullet",
            "items": [
              "[Download on the App Store](/go/app-store)",
              "[Get it on Google Play](/go/google-play)"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Prices and trial details are shown in the app before you subscribe. Want to know who's behind LUX? Read [About The Puppy Pop Academy](/about)."
          }
        ]
      }
    ],
    "seoTitle": "Meet LUX: Your AI Dog Training Coach | The Puppy Pop Academy",
    "seoDescription": "Meet LUX, the AI dog training coach in The Puppy Pop Academy app. Ask questions in your own words and get kind, step-by-step answers for your dog, any time.",
    "source": "Our Story/Meet Lux.docx"
  },
  "/training-philosophy": {
    "title": "Our Training Philosophy: Kind, Reward-Based Training That Works",
    "opening": [
      {
        "kind": "paragraph",
        "text": "This page explains what we believe and why. It's the foundation for every training plan, lesson and LUX answer in the app."
      }
    ],
    "sections": [
      {
        "heading": "Why we choose reward-based training",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Dogs repeat what works for them. When sitting politely earns a treat, a game or your attention, your dog will choose to sit more often. That's the heart of reward-based training: you teach your dog what to do, rather than punishing what you don't want."
          },
          {
            "kind": "paragraph",
            "text": "It's not just a nice idea. The American Veterinary Society of Animal Behavior (AVSAB), a society of veterinarians and animal behaviour researchers, reviewed the evidence and recommends reward-based methods for all dog training. In its [position statement on humane dog training](https://avsab.org/resources/position-statements/), AVSAB says there is no evidence that aversive training is necessary, and that aversive methods can harm both a dog's welfare and the bond with their owner."
          },
          {
            "kind": "paragraph",
            "text": "The research AVSAB reviewed also found that dogs trained with rewards were more attentive to their owners. When training is something your dog looks forward to, every session gets easier, for both of you. You can read a plain-English summary in AVSAB's article [Why You Need To Reward Your Dog in Training](https://avsab.org/why-you-need-to-reward-your-dog-in-training-according-to-the-experts/)."
          }
        ]
      },
      {
        "heading": "Our seven training principles",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "**1. Reward what you want to see**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Catch your dog doing something right and make it worth their while. Rewards can be food, a toy, a game, praise or something your dog really wants, like a sniff of the grass or going through the door. Many owners use a marker word such as \"yes!\" to tell their dog the exact moment they got it right."
          },
          {
            "kind": "ordered",
            "items": [
              "**2. Set your dog up to succeed**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "It's easier to prevent a habit than to undo one. Put the shoes away while your puppy is teething, use a baby gate while you teach calm greetings, and keep your dog on a lead until their recall is reliable. Start new skills somewhere quiet, then slowly add distractions."
          },
          {
            "kind": "ordered",
            "items": [
              "**3. Small steps, short sessions**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Big skills are built from tiny ones. We break every behaviour into small steps and practise for a few minutes at a time, ending each session on a success. If your dog struggles, go back a step. That's not failure; it's good training."
          },
          {
            "kind": "ordered",
            "items": [
              "**4. Understand the \"why\"**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Behaviour is communication. A dog who chews, barks or pulls is usually bored, worried, over-excited or simply hasn't learned another way yet. We look at what your dog needs, such as exercise, sleep, enrichment and company, as well as what you want them to do. Learning to read your dog's body language is one of the most useful skills you can build."
          },
          {
            "kind": "ordered",
            "items": [
              "**5. No force, no fear**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "We don't use or recommend punishment, shouting, \"alpha rolls\", lead jerks, shake cans, or prong, choke or shock collars. AVSAB describes methods like these as aversive, and they can make dogs fearful and damage trust. We also don't follow the outdated idea that you need to be your dog's \"alpha\" or \"pack leader\". AVSAB has published a separate position statement on dominance to help clear up these myths."
          },
          {
            "kind": "ordered",
            "items": [
              "**6. Every dog is an individual**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "A ten-week-old puppy, a teenage dog and a nervous rescue all learn at different speeds. Age, breed, health, history and personality all matter. We go at your dog's pace and never push a worried dog into situations they can't cope with yet."
          },
          {
            "kind": "ordered",
            "items": [
              "**7. Health first, and help when you need it**"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Some behaviour changes have a medical cause, such as pain. If your dog's behaviour changes suddenly, or you're dealing with aggression or serious anxiety, start with your vet. Your vet may refer you to a vet who specialises in behaviour, and a qualified, reward-based trainer can give you hands-on support. Professional bodies such as the [Pet Professional Guild](https://www.petprofessionalguild.com/), a membership association for force-free pet professionals, can help you find one."
          }
        ]
      },
      {
        "heading": "What our philosophy means in the app",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Every part of The Puppy Pop Academy is built on these principles:"
          },
          {
            "kind": "bullet",
            "items": [
              "[Personalised Training](/features/personalised-training) breaks each skill into small, reward-based steps that fit your dog's age, breed, routine and goals.",
              "[LUX, your AI training coach](/meet-lux)**,** answers your questions with the same kind approach.",
              "[Video Analysis](/features/video-analysis) helps you see what's working in your sessions.",
              "[Progress Tracking](/features/progress-tracking) celebrates the small wins that add up.",
              "**The **[Training Library](/training)** and our free **[Dog Training Guides](/guides) follow the same principles, from [puppy training](/training/puppy-training) to [calm behaviour](/training/behaviour-and-calmness)."
            ]
          }
        ]
      },
      {
        "heading": "Common questions about reward-based training",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Will my dog only listen when I have treats?**"
          },
          {
            "kind": "paragraph",
            "text": "No. Food helps when your dog is learning something new. As the skill gets stronger, you reward less often and mix in praise, play and everyday rewards like going outside or saying hello to a friend. Treats become a bonus, not a bribe."
          },
          {
            "kind": "paragraph",
            "text": "**Does reward-based training work for big, strong or \"stubborn\" dogs?**"
          },
          {
            "kind": "paragraph",
            "text": "Yes. AVSAB recommends reward-based methods for all dog training. A dog who seems stubborn usually needs a better reward, an easier step or fewer distractions."
          },
          {
            "kind": "paragraph",
            "text": "**Isn't it slower than using corrections?**"
          },
          {
            "kind": "paragraph",
            "text": "The research doesn't support that. AVSAB found no evidence that aversive methods are more effective than reward-based ones, and reward-based training avoids the fear and stress that corrections can cause."
          },
          {
            "kind": "paragraph",
            "text": "**Do I need to be the \"alpha\"?**"
          },
          {
            "kind": "paragraph",
            "text": "No. Your dog isn't trying to take over the household. Good training is about clear communication and trust, not status."
          },
          {
            "kind": "paragraph",
            "text": "**What if my dog does something dangerous?**"
          },
          {
            "kind": "paragraph",
            "text": "Keep everyone safe first: use a lead, a gate or distance, and stay calm. Then teach a better alternative, and get professional help for anything involving aggression."
          },
          {
            "kind": "paragraph",
            "text": "**Training that works wherever you live**"
          },
          {
            "kind": "paragraph",
            "text": "Dogs everywhere learn the same way, so these principles work in a city apartment, a suburban backyard or out in the country. Just follow your local rules on leads, off-lead areas and dog registration, and make your local vet your first stop for health questions."
          }
        ]
      },
      {
        "heading": "Start training the kind way",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ready to put these principles into practice? Download The Puppy Pop Academy and get a step-by-step plan built around your dog."
          },
          {
            "kind": "bullet",
            "items": [
              "[Download on the App Store](/go/app-store)",
              "[Get it on Google Play](/go/google-play)"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Prices and trial details are shown in the app before you subscribe. Want to know more about us? Read [About The Puppy Pop Academy](/about) or find quick answers in our [FAQs](/faqs)."
          }
        ]
      }
    ],
    "seoTitle": "Our Reward-Based Training Philosophy | The Puppy Pop Academy",
    "seoDescription": "How The Puppy Pop Academy trains dogs: kind, reward-based methods backed by science, small daily steps and no harsh tools. See what it means for your dog.",
    "source": "Our Story/Training Philosophy.docx"
  },
  "/about": {
    "title": "About The Puppy Pop Academy",
    "opening": [
      {
        "kind": "paragraph",
        "text": "Whether you've just brought home a new puppy, adopted a rescue or want a calmer walk with the dog you've had for years, we're here to help you build good habits one small step at a time."
      }
    ],
    "sections": [
      {
        "heading": "Our mission: kind dog training that fits real life",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Most dog owners don't need more information. They need a clear plan, a bit of encouragement and help on the days when training feels slow. That's what The Puppy Pop Academy is for."
          },
          {
            "kind": "paragraph",
            "text": "Our mission is simple: help every dog owner train with kindness, confidence and consistency, wherever they live. We turn proven, reward-based training into short daily steps you can actually fit around work, school runs and everything else. No harsh corrections, no confusing jargon and no pressure to be perfect. Just steady progress that you and your dog can both enjoy."
          },
          {
            "kind": "paragraph",
            "text": "We believe a well-trained dog is a happier dog, and a happier dog makes for a happier home. Good training builds trust, gives your dog more freedom and makes everyday life easier for everyone in the family."
          }
        ]
      },
      {
        "heading": "Part of The Puppy Pop family",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "The Puppy Pop Academy is made by [The Puppy Pop](https://thepuppypop.com.au/), an Australian pet brand that sells dog products and shares everyday advice for owners. The Academy is the training side of that promise: the same care for dogs, now in an app you can use anywhere in the world."
          },
          {
            "kind": "paragraph",
            "text": "If you'd like more tips on everyday dog life, you'll find them on The Puppy Pop's blog, [Doggo Bloggo](https://thepuppypop.com.au/blogs/doggo-bloggo). And when you need training treats, toys or gear, The Puppy Pop store has you covered."
          }
        ]
      },
      {
        "heading": "What we believe",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Kindness works**"
          },
          {
            "kind": "paragraph",
            "text": "We use reward-based training, also called positive reinforcement. You reward the behaviour you want, and your dog learns to choose it again. It's the approach recommended by leading veterinary behaviour experts, including the [American Veterinary Society of Animal Behavior](https://avsab.org/resources/position-statements/), which supports reward-based methods for all dog training. That's why the Academy never recommends punishment, shouting, or prong, choke or shock collars."
          },
          {
            "kind": "paragraph",
            "text": "**Small steps, every day**"
          },
          {
            "kind": "paragraph",
            "text": "Dogs learn best in short, regular sessions. A few focused minutes a day usually does more than one long session a week. Our plans break each skill into small steps, so you always know what to practise next and can finish each session on a win."
          },
          {
            "kind": "paragraph",
            "text": "**Every dog is an individual**"
          },
          {
            "kind": "paragraph",
            "text": "A ten-week-old puppy, a teenage dog testing the rules and a nervous rescue all need different things. That's why your training plan is built around your dog's age, breed, routine and goals, not a one-size-fits-all program."
          },
          {
            "kind": "paragraph",
            "text": "**Honest about our limits**"
          },
          {
            "kind": "paragraph",
            "text": "An app can do a lot, but it isn't a vet. If something might be a health issue, or a behaviour problem like aggression or panic when left alone, we'll always point you to your vet first. Good training and good veterinary care work best together."
          },
          {
            "kind": "paragraph",
            "text": "**Training is for the whole family**"
          },
          {
            "kind": "paragraph",
            "text": "The best results come when everyone uses the same cues and rewards. We keep our language simple and our steps clear, so the whole household can help."
          }
        ]
      },
      {
        "heading": "What The Puppy Pop Academy does",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "The Puppy Pop Academy brings everything you need for everyday training into one app on iPhone and Android:"
          },
          {
            "kind": "bullet",
            "items": [
              "[Personalised Training](/features/personalised-training)**:** a step-by-step plan built around your dog's age, breed, routine and goals.",
              "[LUX AI Coach](/features/lux-ai-coach)**:** ask training questions in your own words and get kind, step-by-step answers that fit your dog.",
              "[Train With Camera](/features/train-with-camera)** and **[Video Analysis](/features/video-analysis)**:** use your phone's camera to train and get feedback on clips of your dog's sessions.",
              "[Progress Tracking](/features/progress-tracking)**:** log every session and watch your dog's skills grow over the weeks.",
              "[The Training Library](/training)**:** lessons on the skills owners ask about most, from [puppy training](/training/puppy-training) and [toilet training](/training/toilet-training) to [recall](/training/recall), [lead walking](/training/lead-walking), [alone time](/training/alone-time) and [calm behaviour](/training/behaviour-and-calmness)."
            ]
          },
          {
            "kind": "paragraph",
            "text": "Want the full picture? See [how The Puppy Pop Academy works](/how-it-works) or explore [all features](/features)."
          }
        ]
      },
      {
        "heading": "Meet LUX, your AI training coach",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "LUX is the friendly AI coach inside the app. When you're stuck, you can ask LUX a question the way you'd ask a friend, like \"Why does my puppy bite my hands?\" or \"How do I stop my dog pulling on the lead?\", and get a clear, reward-based answer that fits your dog."
          },
          {
            "kind": "paragraph",
            "text": "LUX is there for the everyday moments between training sessions: the questions that pop up at 7 am before a walk or at 11 pm when the puppy won't settle. [Meet LUX](/meet-lux) to learn more."
          }
        ]
      },
      {
        "heading": "Who the Academy is for",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "The Puppy Pop Academy is for anyone who wants a well-mannered, confident dog and a kinder way to get there:"
          },
          {
            "kind": "bullet",
            "items": [
              "**New puppy owners** who want a clear plan from day one, from toilet training to the first nights in a crate.",
              "**Owners of teenage dogs** whose recall has gone missing and whose lead walks have turned into tug of war.",
              "**Rescue and adult dog owners** helping a dog settle in, build trust and learn new routines.",
              "**Busy families** who need training that fits into a few minutes a day.",
              "**First-time owners anywhere in the world** who'd like friendly guidance without the jargon."
            ]
          }
        ]
      },
      {
        "heading": "Training that works around the world",
        "level": 3,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Dogs everywhere learn the same way, so our reward-based methods work whether you live in a city apartment, a suburban house or out in the country. Our lessons focus on the situations owners face every day: busy streets, quiet parks, visitors at the door and time home alone. Just follow your local rules on leads, off-lead areas and dog registration, and make your local vet your first stop for any health questions."
          }
        ]
      },
      {
        "heading": "How we use AI responsibly",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "AI helps us give personalised support to dog owners at any hour, but we believe you should know how it works. The app's AI features use Google Gemini, which processes the training information, images and videos you share so the app can respond. AI features have usage allowances, so they aren't unlimited."
          },
          {
            "kind": "paragraph",
            "text": "Like any AI, LUX can sometimes get things wrong, so we encourage you to use your own judgement and to check with your vet about anything health-related. You can read exactly what we collect, why, and how we protect it in our **Privacy Policy publication details pending**."
          }
        ]
      },
      {
        "heading": "Our promises to you",
        "level": 2,
        "blocks": [
          {
            "kind": "bullet",
            "items": [
              "**Clear pricing.** [Premium](/premium) comes in Weekly, Monthly and Annual plans, and you'll always see the exact price in your local currency before you subscribe. Everything about billing, renewals and cancelling is explained on our [Subscription information](/subscription-information) page.",
              "**Easy cancelling.** You can cancel at any time in your App Store or Google Play settings.",
              "**Kind methods only.** Every plan, lesson and LUX answer is built on reward-based training.",
              "**Respect for your data.** We explain how we handle your information in our **Privacy Policy publication details pending** and **Terms publication details pending**.",
              "**Real people behind the app.** If something isn't right, email us and a member of our team will help."
            ]
          }
        ]
      },
      {
        "heading": "Free help, wherever you are",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "You don't need a subscription to start learning. We share free, practical help for dog owners around the world:"
          },
          {
            "kind": "bullet",
            "items": [
              "[Dog Training Guides](/guides)**:** step-by-step answers to everyday problems.",
              "[Blog](https://thepuppypop.com.au/blogs/doggo-bloggo)**:** seasonal tips, app news and owner stories.",
              "[Resources](/premium/resources)**:** checklists and helpful links in one place.",
              "[FAQs](/faqs)**:** quick answers about the app, Premium and your account."
            ]
          }
        ]
      },
      {
        "heading": "About us: quick answers",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "**Who owns The Puppy Pop Academy?**"
          },
          {
            "kind": "paragraph",
            "text": "The Puppy Pop Academy is made by The Puppy Pop and operated by The Puppy Pop Pty Ltd, an Australian company."
          },
          {
            "kind": "paragraph",
            "text": "**Is The Puppy Pop Academy only for Australian dog owners?**"
          },
          {
            "kind": "paragraph",
            "text": "No. We're based in Australia, but the app and this website are made for dog owners everywhere. Reward-based training works the same way for dogs in every country, and the App Store and Google Play show prices in your local currency."
          },
          {
            "kind": "paragraph",
            "text": "**What training methods do you use?**"
          },
          {
            "kind": "paragraph",
            "text": "Only kind, reward-based methods, also called positive reinforcement. We never recommend punishment, shouting, or prong, choke or shock collars."
          },
          {
            "kind": "paragraph",
            "text": "**Is LUX a vet or a dog **behaviourist**?**"
          },
          {
            "kind": "paragraph",
            "text": "No. LUX is an AI training coach that helps with everyday training. It can't examine or diagnose your dog. For health or serious behaviour concerns, please talk to your vet."
          }
        ]
      },
      {
        "heading": "Get in touch",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "We'd love to hear from you, whether it's a question, feedback or a story about your dog's progress."
          },
          {
            "kind": "bullet",
            "items": [
              "**Email:** [sales@thepuppypop.com.au](mailto:sales@thepuppypop.com.au)",
              "**Contact form:**Academy contact channel pending**",
              "**Company:** The Puppy Pop Pty Ltd, Australia"
            ]
          }
        ]
      },
      {
        "heading": "Start training with The Puppy Pop Academy",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Your dog is ready to learn. Download The Puppy Pop Academy and start with your first short session today."
          },
          {
            "kind": "bullet",
            "items": [
              "[Download on the App Store](/go/app-store)",
              "[Get it on Google Play](/go/google-play)"
            ]
          },
          {
            "kind": "paragraph",
            "text": "Prices and trial details are shown in the app before you subscribe."
          }
        ]
      }
    ],
    "seoTitle": "About Us: Kind Dog Training App | The Puppy Pop Academy",
    "seoDescription": "Meet The Puppy Pop Academy, the reward-based dog training app from The Puppy Pop. Personalised plans, LUX the AI coach and kind methods for dogs everywhere.",
    "source": "Dog Training Guides/About.docx"
  },
  "/faqs": {
    "title": "The Puppy Pop Academy FAQs",
    "opening": [
      {
        "kind": "paragraph",
        "text": "[Getting started](/faqs) · [Everyday training](/faqs) · [LUX, camera and progress](/faqs) · [Premium and billing](/faqs) · [Downloads and privacy](/faqs)"
      }
    ],
    "sections": [],
    "faqGroups": [
      {
        "title": "Getting started with the Academy",
        "items": [
          {
            "question": "What is The Puppy Pop Academy?",
            "answer": "The Puppy Pop Academy is a reward-based dog training app for puppies and adult dogs. Choose an everyday goal, follow a lesson and try it with your dog. To see what your first session could look like, explore [how the Academy works](/how-it-works)."
          },
          {
            "question": "What should I teach my puppy first?",
            "answer": "Start with something your puppy will use today. A name game is an easy first choice. Say their name once in a quiet room and reward them when they look towards you. For more first-week exercises, explore the [Puppy Training lessons](/training/puppy-training). [www.dogstrust.org.uk](https://www.dogstrust.org.uk/dog-advice/training/basics/name-training)"
          },
          {
            "question": "Can I use the app with an adult or rescue dog?",
            "answer": "Yes. Start with what your dog is comfortable doing now. If you’ve recently adopted them, notice what they enjoy and which cues they already recognise. A familiar game or a few relaxed steps on a lead can help you choose a starting point in the [Training Library](/training)."
          },
          {
            "question": "How does the Academy personalise my dog’s training?",
            "answer": "Your dog’s age, training experience and the goal you choose help shape the lessons the Academy recommends. A goal such as “walk past our gate on a loose lead” gives you something specific to work towards. [Explore Personalised Training](/features/personalised-training)."
          },
          {
            "question": "How long should a dog training session last?",
            "answer": "Try a few minutes on one skill, then pause while your dog is still interested. Two or three relaxed attempts before breakfast can be a whole session. If your dog keeps wandering off, give them a break and try an easier step later. [www.rspca.org.uk](https://www.rspca.org.uk/adviceandwelfare/pets/dogs/training)"
          },
          {
            "question": "Do I have to use treats for reward-based training?",
            "answer": "A reward can be a small treat, a favourite toy or a game your dog enjoys. Timing matters. If you’re teaching a sit, offer the reward while your dog is still sitting. Read the [veterinary behaviour guidance on reward-based training](https://avsab.org/resources/position-statements/). [www.rspca.org.uk](https://www.rspca.org.uk/adviceandwelfare/pets/dogs/training)"
          }
        ]
      },
      {
        "title": "Everyday training at home and on walks",
        "items": [
          {
            "question": "What should I do if my puppy keeps having toilet accidents?",
            "answer": "Look for a pattern. If accidents often happen after naps, take your puppy to their toilet spot as soon as they wake up. Reward them when they finish in the right place. If an accident happens indoors, clean it calmly. [Build a toilet training routine](/training/toilet-training). [www.dogstrust.org.uk](https://www.dogstrust.org.uk/dog-advice/training/basics/house-or-toilet-training)"
          },
          {
            "question": "How can I help my dog feel comfortable in a crate?",
            "answer": "Secure the door open so your dog can explore and leave freely. If they hesitate at the entrance, place a treat near the doorway and give them time. Practise closing the door only after they can relax inside with it open. [Follow the crate training steps](/training/crate-training). [www.dogstrust.org.uk](https://www.dogstrust.org.uk/dog-advice/training/home/crate-training)"
          },
          {
            "question": "Why does my dog come when called indoors but ignore me outside?",
            "answer": "Even a quiet garden has smells and movement that compete for your dog’s attention. Practise from a few steps away in a secure, enclosed space and reward your dog when they reach you. Keep them on a lead near roads. [Practise recall training](/training/recall). [www.dogstrust.org.uk](https://www.dogstrust.org.uk/dog-advice/training/basics/recall-training)"
          },
          {
            "question": "Where should I start if my dog pulls on the lead or leash?",
            "answer": "Notice where the lead first goes tight. If it happens at your gate, practise a few steps before you reach it. Reward your dog beside you while the lead is still loose, then walk on together. [Try a loose lead walking lesson](/training/lead-walking). [www.dogstrust.org.uk](https://www.dogstrust.org.uk/dog-advice/training/outdoors/walking-nicely-training)"
          },
          {
            "question": "How do I get my dog used to spending time alone?",
            "answer": "Begin with a separation your dog finds easy. That might mean taking one step away from their bed and returning while they’re still relaxed. Increase the distance or time gradually. If your dog panics when you leave, speak with your veterinarian. [Explore Alone Time training](/training/alone-time). [www.dogstrust.org.uk](https://www.dogstrust.org.uk/dog-advice/training/home/time-alone)"
          },
          {
            "question": "How can I help my dog settle when visitors arrive?",
            "answer": "Start when the house is quiet. Put a mat a comfortable distance from the door and reward your dog for choosing to rest there. Once they can settle with you nearby, practise with one familiar visitor. [Read the Academy’s dog training guides](/guides). [www.dogstrust.org.uk](https://www.dogstrust.org.uk/dog-advice/training/basics/settle-training)"
          },
          {
            "question": "How can two people train the same dog consistently?",
            "answer": "Agree on the word and what earns the reward. If one person uses “down” for lying on the floor and another uses it for getting off the sofa, choose a separate cue for each action. Take turns practising so your dog hears the same cue from both of you. [www.akc.org](https://www.akc.org/expert-advice/training/importance-consistency-training-dog/)"
          },
          {
            "question": "Should I repeat a lesson or move on?",
            "answer": "Repeat it if your dog still needs help with the first step. When they can do it comfortably several times, change one thing. For example, if they settle on a mat while you sit beside them, try standing up briefly before adding a visitor to the room. [www.dogstrust.org.uk](https://www.dogstrust.org.uk/dog-advice/training/basics/settle-training)"
          }
        ]
      },
      {
        "title": "LUX AI Coach, camera tools and progress",
        "items": [
          {
            "question": "What can I ask LUX AI Coach?",
            "answer": "Ask about a moment you noticed during practice. “My puppy sits, then jumps up when I reach for the treat. When should I reward them?” gives LUX a clear question to work with. Include the cue you used and what your dog did next. [Meet LUX AI Coach](/features/lux-ai-coach)."
          },
          {
            "question": "Do I need to film every training session?",
            "answer": "No. You can read a lesson, put your phone down and practise together. Use the camera when there’s something you’d like to see more clearly, such as whether your dog stands up before or after your hand moves."
          },
          {
            "question": "What’s the difference between Train With Camera and Video Analysis?",
            "answer": "Use [Train With Camera](/features/train-with-camera) to record an exercise with on-screen guidance where supported. Choose [Video Analysis](/features/video-analysis) when you already have a recording and want feedback on that session. Check your in-app offer for access to each tool."
          },
          {
            "question": "How should I position my phone for a training video?",
            "answer": "Set your phone on a stable surface. Frame both you and your dog so the cue, your hand movement and your dog’s response are visible. For a walking exercise, a few steps filmed from the side can show when the lead first tightens."
          },
          {
            "question": "How can I tell whether my dog is making progress?",
            "answer": "Compare the same exercise in a similar setting. Perhaps last week you needed to show a treat before your dog looked up, and today they turn when they hear their name. Use your available [training history and progress tools](/features/progress-tracking) to revisit the lesson."
          },
          {
            "question": "When should I speak to a veterinarian or behaviour professional?",
            "answer": "If your dog’s behaviour changes suddenly, an exercise seems painful or you’re worried someone may be bitten, pause the exercise and speak to your veterinarian. For individual behaviour support, the [IAABC consultant directory](https://iaabc.org/certs/members) lets you search by species and country. [www.merckvetmanual.com](https://www.merckvetmanual.com/dog-owners/behavior-of-dogs/diagnosing-behavior-problems-in-dogs)"
          }
        ]
      },
      {
        "title": "Premium, free trials and billing",
        "items": [
          {
            "question": "What does Puppy Pop Premium include?",
            "answer": "The [Premium feature overview](/premium/whats-included) covers personalised plans, LUX coaching, camera practice, video feedback and training history. Before subscribing, check which tools your in-app offer includes and whether there are limits on coaching or video submissions."
          },
          {
            "question": "How much does Puppy Pop Premium cost in my country?",
            "answer": "The Academy lists **Weekly Access**, **Monthly Membership** and **Annual Membership**. Open the purchase screen to see the plans offered in your region, the price in your store’s currency and how often you’ll be billed. [Compare Premium options](/premium)."
          },
          {
            "question": "Is there a free trial?",
            "answer": "Monthly Membership may offer a **3-day free trial** if your store has enabled it and your account is eligible. For any plan, check that the purchase screen shows a trial before you confirm. [Read the free trial details](/premium/free-trial)."
          },
          {
            "question": "What happens when my free trial ends?",
            "answer": "If you choose an auto-renewing trial, the store charges the renewal price shown in your offer unless you cancel by its deadline. Check the date of the first charge before starting. [Review Academy Subscription Information](/subscription-information). [developer.apple.com](https://developer.apple.com/app-store/subscriptions/)"
          },
          {
            "question": "How do I cancel my subscription?",
            "answer": "Use the store account on your purchase receipt. If Apple billed you, open [Manage Apple subscriptions](https://apps.apple.com/account/subscriptions). If Google Play billed you, follow [Google Play’s cancellation instructions](https://support.google.com/googleplay/answer/7018481). Check the status afterwards to confirm when the subscription ends. [support.apple.com](https://support.apple.com/en-us/118428)"
          },
          {
            "question": "If I choose an annual plan, will I pay monthly?",
            "answer": "The annual plan bills **once a year**. A monthly equivalent is the yearly price divided by twelve so you can compare plans. The annual total on the purchase screen is the amount due for that billing period. Choose monthly billing if you want to pay each month."
          },
          {
            "question": "How do I request a refund?",
            "answer": "Start with the store that processed your payment. Use [Apple’s refund request page](https://reportaproblem.apple.com/) or [Google Play’s refund guidance](https://support.google.com/googleplay/answer/2479637). Eligibility depends on the purchase and the rules that apply in your country or region. [support.apple.com](https://support.apple.com/en-us/118223)"
          },
          {
            "question": "I’ve paid for Premium. Why is a feature still locked?",
            "answer": "Check that the subscription is active in the store account you used to pay and that your plan includes the feature. If both are correct, tell **Academy contact channel pending** which store billed you, your plan name and the feature you tried to open."
          }
        ]
      },
      {
        "title": "Downloads, privacy and support",
        "items": [
          {
            "question": "Is the app available for my phone and country?",
            "answer": "Choose the download link for your device below. Your App Store or Google Play listing shows whether you can install the Academy in your country or region and which devices it supports."
          },
          {
            "question": "What should I know before sharing a training photo or video?",
            "answer": "Read the **Privacy Policy publication details pending** before uploading. When framing your shot, focus on you and your dog. Check the background for other people, address labels or anything else you’d prefer to keep out of the recording."
          },
          {
            "question": "How do I delete my Academy account and stop future payments?",
            "answer": "Follow the **Account and Data Deletion details pending** to request removal of your account or personal data. If you also have a paid plan, open the store account that billed you and cancel the subscription there to stop future renewals. [support.apple.com](https://support.apple.com/en-us/118428)"
          },
          {
            "question": "How do I report an app issue or ask about a lesson?",
            "answer": "Send a message through **Academy contact channel pending**. For an app issue, include your device, the screen you were on and what happened. For a lesson question, name the lesson and the step you were trying so the team knows exactly where to look. [Download on the App Store](/go/app-store) · [Get it on Google Play](/go/google-play)"
          }
        ]
      }
    ],
    "seoTitle": "Dog Training App FAQs | The Puppy Pop Academy",
    "seoDescription": "Find answers about Academy lessons, LUX AI Coach, camera tools, Premium trials and subscriptions. Get help with your account or your next training session.",
    "source": "Dog Training Guides/FAQs.docx"
  },
  "/guides/dog-pulls-at-start-of-walk": {
    "title": "What to Do When Your Dog Pulls at the Start of a Walk",
    "opening": [
      {
        "kind": "paragraph",
        "text": "**Start just before the place your dog usually pulls. Reward one or two steps while the lead is** still loose, then give your dog a chance to move forward or sniff. Loose-lead walking, also called loose-leash walking, leaves room for your dog to explore. They can walk a little ahead of you and still leave a curve in the lead."
      }
    ],
    "sections": [
      {
        "heading": "Find the first place the lead goes tight",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "On one ordinary outing, notice what happens immediately before you feel the pull. Maybe your dog waits while you put on your shoes but surges as the apartment lift opens. Maybe they leave the house comfortably until the hedge where other dogs have been. Those two dogs have different places to practise."
          },
          {
            "kind": "paragraph",
            "text": "Pick a landmark you’ll recognise tomorrow. “The lead tightened at the bottom step” tells you more than “the walk went badly”. You can begin on the path just before that step, where your dog can still walk with you comfortably."
          }
        ]
      },
      {
        "heading": "Rehearse the first few steps",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "Choose a quiet moment. If your puppy has just woken and needs a toilet break, take them** to their usual spot first. Practise walking later, when there’s less urgency.",
              "Clip on the lead before opening the outside door. Have a small reward ready. If the** doorway itself is exciting, begin inside with the door closed and take two steps together.",
              "Reward while there’s slack. Give the treat beside your leg on the side your dog is walking.** After a couple of comfortable steps, continue together. It’s fine to practise only as far as the gate today.",
              "If the lead tightens, pause where it’s safe. Keep your hand steady and give your dog a** moment to turn or move back. When there’s slack, walk on. If another dog or a noisy vehicle is too close for your dog to settle, give them more space."
            ]
          },
          {
            "kind": "paragraph",
            "text": "If you find yourself stopping every second step, move the exercise to an easier stretch. Pay attention to the steps going well so your dog gets rewarded while you’re both moving. [VCA’s](https://vcahospitals.com/know-your-pet/controlling-pulling-on-walks) [guide to pulling on walks](https://vcahospitals.com/know-your-pet/controlling-pulling-on-walks) gives more examples of how to reward movement on a loose lead."
          },
          {
            "kind": "paragraph",
            "text": "[thepuppypopacademy.com](/)"
          },
          {
            "kind": "paragraph",
            "text": "[Dog Training Guides](/guides)"
          }
        ]
      },
      {
        "heading": "Let the sniff be the reward",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Suppose your dog is pulling towards a particular tree. Start far enough away that they can take a step towards it with you on a loose lead. After a few easy steps, say “go sniff” and walk over together. The chance to investigate the tree can be the reward. You can use the same idea on an ordinary walk whenever there’s a safe patch your dog wants to explore."
          }
        ]
      },
      {
        "heading": "What would progress look like on your street?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Yesterday, the lead tightened while you were locking the door. Today, it stayed loose all the way to the gate. That’s a change worth noticing even if the rest of the walk felt much the same. Once the first stretch is comfortable, pick the next landmark and practise there."
          },
          {
            "kind": "paragraph",
            "text": "[Start with the Academy’s](/training/lead-walking) [Lead Walking lesson](/training/lead-walking). If your dog watches your treat hand or jumps when you reach for a reward, read [when to reward your dog during training](/guides/when-to-reward-your-dog) before your next walk."
          },
          {
            "kind": "paragraph",
            "text": "[Download on the App Store · Get it on Google Play](/go/app-store)"
          }
        ]
      }
    ],
    "seoTitle": "Dog Pulling at the Start of Walks? | The Puppy Pop Academy",
    "seoDescription": "Does your dog pull as soon as you leave home? Find the first tight-leash moment, practise a few loose steps and use sniff breaks to reward calmer walking.",
    "source": "Dog Training Guides/Blog/Dog-Pulling-at-the-Start-of-a-Walk.pdf"
  },
  "/guides/when-to-reward-your-dog": {
    "title": "When Should You Reward Your Dog During Training?",
    "opening": [
      {
        "kind": "paragraph",
        "text": "**Reward the action you want as it happens or immediately afterwards. For a sit, that’s the** instant your dog’s bottom touches the floor. Have the treat within reach before you ask. If you need a moment to get it to your dog, a short word such as “yes” can tell them exactly what earned it."
      }
    ],
    "sections": [
      {
        "heading": "What does “yes” mean to your dog?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Trainers call this word a marker. Think of the difference between “sit” and “yes”. “Sit” asks your dog to do something. “Yes” tells them they’ve just done something that earns a reward."
          },
          {
            "kind": "paragraph",
            "text": "Give the word a meaning before you try it in a lesson. In a quiet room, say “yes” once, then give a small treat. Repeat a few times at an easy pace. Once your dog begins to expect a treat when they hear the word, you can use it to pick out an action. Follow each “yes” with the promised reward. For more on how dogs learn this connection, see [VCA’s guide to markers in puppy](https://vcahospitals.com/know-your-pet/puppy-behavior-and-training-training-basics) [training](https://vcahospitals.com/know-your-pet/puppy-behavior-and-training-training-basics) [.](https://vcahospitals.com/know-your-pet/puppy-behavior-and-training-training-basics)"
          }
        ]
      },
      {
        "heading": "Try the timing with a sit your dog already knows",
        "level": 2,
        "blocks": [
          {
            "kind": "ordered",
            "items": [
              "Get one treat ready. Keep it within reach and let your hand rest. If you normally hold food** above your dog’s head, try keeping it by your side for this exercise.",
              "Give the familiar cue once. Watch your dog’s hips. Say “yes” as their bottom meets the** floor.",
              "Bring the treat to your dog. Offer it at a height they can reach while seated. If you lift your** hand as their nose approaches, they may stand up to follow it.",
              "Let them move and try again. If they pop up after you’ve said “yes”, still give the reward.** On the next attempt, have it closer. You can work on holding the sit after the action itself is familiar."
            ]
          },
          {
            "kind": "paragraph",
            "text": "[thepuppypopacademy.com](/)"
          },
          {
            "kind": "paragraph",
            "text": "[Dog Training Guides](/guides)"
          }
        ]
      },
      {
        "heading": "Three moments you can catch today",
        "level": 2,
        "blocks": [
          {
            "kind": "table",
            "rows": [
              [
                "**What you’re teaching**",
                "**The moment to reward**"
              ],
              [
                "Turning towards you when called by name",
                "Your dog turns their head towards you. Say “yes”, then reach for the treat."
              ],
              [
                "Lying down on a mat",
                "Their elbows touch the mat. Deliver the treat low enough for them to stay there comfortably."
              ],
              [
                "Walking on a loose lead",
                "They take a step beside you while the lead still has a curve. Offer the reward close to your leg."
              ]
            ]
          }
        ]
      },
      {
        "heading": "What if my dog only listens when they see food?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Watch which moves first, your hand or your dog. If you always dip into the treat pouch before saying “sit”, that movement may be part of the cue your dog recognises. For a skill they already know, start with empty, still hands and a reward nearby. Give the familiar cue, mark the response and then reach for the reward. If that’s too hard, return to a familiar hand signal and reward a successful attempt."
          },
          {
            "kind": "paragraph",
            "text": "For your next session, pick just one of the moments in the table. Two or three tries are enough to notice whether your timing changes what your dog does. For a simple first exercise, explore [Puppy Training](/training/puppy-training). If you want to practise on your next walk, try [rewarding the first few loose-lead](/guides/dog-pulls-at-start-of-walk) [steps](/guides/dog-pulls-at-start-of-walk)."
          },
          {
            "kind": "paragraph",
            "text": "[Download on the App Store · Get it on Google Play](/go/app-store)"
          }
        ]
      }
    ],
    "seoTitle": "When to Reward Your Dog in Training | The Puppy Pop Academy",
    "seoDescription": "Learn when to give your dog a treat, how to use a marker word and where to place the reward so your puppy or adult dog knows which action earned it.",
    "source": "Dog Training Guides/Blog/When-to-Reward-Your-Dog.pdf"
  },
  "/guides/why-your-dog-ignores-recall-outside": {
    "title": "Why Does My Dog Come When Called at Home but Ignore Me Outside?",
    "opening": [
      {
        "kind": "paragraph",
        "text": "**Coming when called outdoors asks your dog to leave something interesting to get back to** **you. At home, they’ve had plenty of practice doing that. In a garden, yard or park, a new scent** can make even a two-step return difficult. Make your first outdoor attempt shorter than the one your dog can already manage indoors."
      }
    ],
    "sections": [
      {
        "heading": "Notice what your dog does after you call",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "“They ignored me” can describe quite different moments. Watch the next time you practise in a secure place. What you see can help you choose one change."
          },
          {
            "kind": "paragraph",
            "text": "**They keep their nose to the ground. For the next attempt, stand closer and wait until they** • lift their head. Give the cue during that break in sniffing."
          },
          {
            "kind": "paragraph",
            "text": "**They glance at you, then go back to the scent. They noticed you. Make the return easier by** • trying it a few paces away from that patch, with a reward you know they enjoy."
          },
          {
            "kind": "paragraph",
            "text": "**They run towards you but stop just out of reach. Notice where your hand usually meets** • them. Try a shorter return and deliver the reward beside your leg. Let them come to your hand at their own pace."
          }
        ]
      },
      {
        "heading": "Try a two-step outdoor recall",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose a quiet, securely enclosed space. If you don’t have one, work in a quiet place where dogs are welcome and keep your dog on a lead. Near roads, keep the lead short enough to prevent your dog reaching traffic. In a suitable open space away from hazards, a long training line attached to a well-fitting harness gives you room to practise as you build distance."
          },
          {
            "kind": "ordered",
            "items": [
              "Let your dog explore for a moment. Start just a couple of steps apart, with the lead slack if you’re using one.",
              "When your dog is between sniffs, say your usual recall word once in a friendly voice. If the way behind you is clear, take a step back.",
              "Welcome them when they reach you and give the reward close to your side. When it’s safe, let them return to the sniff they left."
            ]
          },
          {
            "kind": "paragraph",
            "text": "If the call goes unanswered, calmly walk closer and reset. A second, louder call from the same spot leaves the dog facing the same distraction. If they do come back late, welcome them. The [UC Davis veterinary guide to recall](https://healthtopics.vetmed.ucdavis.edu/health-topics/canine/recall-training-dogs) explains how distance, distractions and the response your dog receives can affect the next attempt."
          },
          {
            "kind": "paragraph",
            "text": "[thepuppypopacademy.com](/)"
          },
          {
            "kind": "paragraph",
            "text": "[Dog Training Guides](/guides)"
          }
        ]
      },
      {
        "heading": "Give coming back more than one ending",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Think about the last few times you called your dog outdoors. Did each return lead straight to the end of the walk? On your next outing, try one easy recall midway through. Reward your dog, then walk back together to the spot they were investigating. Even on a lead, coming to you can be part of the fun."
          }
        ]
      },
      {
        "heading": "How will you know when to make it harder?",
        "level": 2,
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Look for a return your dog can repeat in the same place. Then change one thing. Try a little more distance at the quiet end of the garden, or keep the distance short while someone walks past further away. If your dog struggles, go back to the last version they could do comfortably."
          },
          {
            "kind": "paragraph",
            "text": "[Pick one safe place and one recall cue for your next outing. Follow the Academy’s](/training/recall) [recall training](/training/recall) [lesson](/training/recall) [for the full exercise. If your dog keeps stopping at the same point, describe that exact](/training/recall) [moment to](/features/lux-ai-coach) [LUX AI Coach](/features/lux-ai-coach)."
          },
          {
            "kind": "paragraph",
            "text": "[Download on the App Store · Get it on Google Play](/go/app-store)"
          }
        ]
      }
    ],
    "seoTitle": "Why Your Dog Ignores Recall Outside | The Puppy Pop Academy",
    "seoDescription": "Does your dog come indoors but ignore you outside? Try a short recall game, learn when to give the cue and build up to practising around distractions.",
    "source": "Dog Training Guides/Blog/Why-Your-Dog-Ignores-Recall-Outside.pdf"
  }
};
