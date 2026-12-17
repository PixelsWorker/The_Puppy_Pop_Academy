export type AcademyPage = { title: string; path: string; group: "How it works" | "Features" | "Training" | "Premium" | "Our story" | "Guides" | "Support"; summary: string; paragraphs: string[]; highlights?: string[]; seoTitle?: string; seoDescription?: string; excerpt?: string };
export const pages: AcademyPage[] = [
  {
    "title": "How The Puppy Pop Academy works",
    "path": "/how-it-works",
    "group": "How it works",
    "summary": "Tell us about your dog and one thing you’d love to make easier. Perhaps it’s a calmer walk to the park, coming back when called or getting outside in time for a toilet break. The Puppy Pop Academy uses your dog’s age, experience and training goals to suggest a lesson you can practise together.",
    "paragraphs": [
      "Work through short, reward-based exercises at your own pace. When a question comes up, ask LUX AI Coach. When you return for another session, your training history helps you pick up where you left off.",
      "[Explore Academy features](/features)"
    ],
    "highlights": [
      "From your dog’s profile to your first training session",
      "What would you like to work on first?",
      "Choose the right tool for your training session",
      "Frequently asked questions"
    ],
    "seoTitle": "How The Puppy Pop Academy Works | Personalised AI Dog Training",
    "seoDescription": "See how The Puppy Pop Academy tailors dog training to your goals. Choose reward-based lessons, ask LUX AI Coach for help and track your dog’s progress."
  },
  {
    "title": "Personalised dog training for your dog’s everyday life",
    "path": "/features/personalised-training",
    "group": "Features",
    "summary": "What would you most like your dog to learn? Perhaps you’d love to open the front door without a rush of paws, enjoy a walk with some slack in the lead, or call your dog in from the garden just once.",
    "paragraphs": [
      "The Puppy Pop Academy helps you choose what to practise. Tell the app about your dog’s age, training experience and goals, and it uses those details to suggest relevant lessons. You can start with one skill that would make a difference to your day, then build on it as your dog learns."
    ],
    "highlights": [
      "What makes the training personal?",
      "What a personalised training goal looks like",
      "Choose a goal that fits your dog",
      "Make the lesson part of a routine you already have"
    ],
    "seoTitle": "Personalised Dog Training Plans | The Puppy Pop Academy",
    "seoDescription": "Find dog training lessons that fit your dog’s age, experience and goals. Build everyday skills with personalised, reward-based guidance from The Puppy Pop Academy."
  },
  {
    "title": "LUX AI Coach for everyday dog training questions",
    "path": "/features/lux-ai-coach",
    "group": "Features",
    "summary": "Your puppy sits when you reach for a treat, then pops back up before you’ve had a chance to reward them. Do you repeat the cue, change when you give the treat or make the exercise easier? That’s the kind of question you can bring to LUX, the AI dog training coach inside The Puppy Pop Academy.",
    "paragraphs": [
      "Tell LUX what you were practising, what your dog did and which part left you unsure. You can ask for a simpler explanation of a lesson, help breaking an exercise into smaller steps or an idea to try next time."
    ],
    "highlights": [
      "How to ask LUX about a training session",
      "What can I ask LUX AI Coach?",
      "Use a follow-up question to make the guidance useful",
      "When a photo or training clip would help"
    ],
    "seoTitle": "LUX AI Coach for Dog Training | The Puppy Pop Academy",
    "seoDescription": "Ask LUX AI Coach about puppy routines, recall and lead walking. Describe what happened during practice and get ideas for your next dog training session."
  },
  {
    "title": "Train With Camera: Real-Time Feedback While You Train Your Dog",
    "path": "/features/train-with-camera",
    "group": "Features",
    "summary": "Train With Camera is The Puppy Pop Academy's real-time training feature. Prop your phone up nearby, start a lesson and the app follows the session with you. It detects your commands, shows instant feedback and coaches your reward timing while you train, not afterwards.",
    "paragraphs": [
      "It's a bit like having a coach beside you every time you practise. All you need is your phone and a pocket full of treats.",
      "**Real-time feedback · Just your phone · Reward-based**"
    ],
    "highlights": [
      "How to use Train With Camera",
      "What a camera-assisted training session can look like",
      "Train With Camera or Video Analysis?",
      "Privacy and safety"
    ],
    "seoTitle": "Real-Time Dog Training Feedback | The Puppy Pop Academy",
    "seoDescription": "Prop up your phone and train. Train With Camera detects your commands, coaches your reward timing and scores your dog's focus, in real time."
  },
  {
    "title": "Why Watching Your Training Back Helps",
    "path": "/features/video-analysis",
    "group": "Features",
    "summary": "When you're training, your attention is split between your dog, your cues and the treat pouch. Small things slip past: a reward that arrives late, a cue said twice, or a dog who looked away just before you asked.",
    "paragraphs": [
      "Those small things add up. In a [University of Waikato study](https://researchcommons.waikato.ac.nz/server/api/core/bitstreams/9f40c36a-c2ee-4313-8806-d361143b03b0/content) that filmed owners at dog training clubs, dogs didn't respond to 44% of their owners' commands. The researcher also found that delayed rewards are common in everyday training.",
      "Dogs communicate in quick, subtle ways too. [Dogs Trust](https://www.dogstrust.org.uk/help-advice/behaviour/signs-your-dog-may-be-stressed) notes that many body language signals happen fast and are easy to miss. On video, you can replay the moment, and Video Analysis points out what to change. New to reading your dog? Start with [RSPCA Australia's guide to dog body language](https://kb.rspca.org.au/knowledge-base/what-does-my-dogs-body-language-mean/)."
    ],
    "highlights": [
      "How to use Video Analysis",
      "What makes a dog training video useful?",
      "What to Film: Ideas for Your First Clips",
      "When to Use Video Analysis, Train With Camera or LUX"
    ],
    "seoTitle": "Dog Training Video Analysis | The Puppy Pop Academy",
    "seoDescription": "Upload a clip of your dog training session and get feedback on your timing, consistency and technique, so you know exactly what to change next time."
  },
  {
    "title": "Track your dog’s training progress",
    "path": "/features/progress-tracking",
    "group": "Features",
    "summary": "Last week, getting the lead on took most of your dog’s attention. Today, you clipped it on and walked together to the gate. It’s a small change, and one you might miss if you only think about how far you still want to walk.",
    "paragraphs": [
      "**Progress Tracking** in The Puppy Pop Academy helps you look back at the lessons you’ve completed and pick up where you left off. Use your training history alongside what you notice at home to decide whether to repeat an exercise, try it in a different setting or choose a new skill."
    ],
    "highlights": [
      "Why Tracking Your Dog's Training Progress Helps",
      "How progress tracking works",
      "What does dog training progress look like?",
      "When should you repeat a lesson?"
    ],
    "seoTitle": "Dog Training Progress Tracking | The Puppy Pop Academy",
    "seoDescription": "Track your dog’s training progress with The Puppy Pop Academy. Review completed lessons, revisit familiar skills and decide what to practise next."
  },
  {
    "title": "Dog Training Library: Step-by-Step Lessons for Every Dog",
    "path": "/training",
    "group": "Training",
    "summary": "The Puppy Pop Academy Training Library brings together step-by-step, reward-based dog training lessons for the skills most owners need: puppy foundations, recall, toilet and crate training, lead walking, alone time and calm behaviour. Every topic is in the app, so lessons slot straight into your dog's personalised plan.",
    "paragraphs": [
      "Pick a topic below, or let the app work out where your dog should start."
    ],
    "highlights": [
      "Dog Training Library for Puppies and Adult Dogs",
      "Browse training by goal",
      "Which training topic should I choose first?",
      "How to use a lesson in everyday life"
    ],
    "seoTitle": "Dog Training Library for Puppies & Adult Dogs | The Puppy Pop Academy",
    "seoDescription": "Browse reward-based dog training lessons for puppies and adult dogs. Choose a goal, from toilet training and recall to loose lead walking and settling at home."
  },
  {
    "title": "Puppy Training: How to Train Your New Puppy, Step by Step",
    "path": "/training/puppy-training",
    "group": "Training",
    "summary": "Puppy training teaches your new dog the routines and skills they need for life: where to go to the toilet, how to settle in their crate, how to respond to simple cues like sit and come, and how to feel confident in a busy world. The best time to start is the day your puppy comes home, with short, reward-based sessions.",
    "paragraphs": [
      "This guide covers what to teach first, a schedule for your first eight weeks together, and how to handle the most common puppy problems."
    ],
    "highlights": [
      "What Puppy Training Covers",
      "What should I teach my puppy first?",
      "Help your puppy settle while you’re nearby",
      "What if a lesson works one day and feels harder the next?"
    ],
    "seoTitle": "Puppy Training Guide & Lessons | The Puppy Pop Academy",
    "seoDescription": "Bringing home a puppy? Learn what to teach first, from toilet and crate training to socialisation and first cues, with reward-based lessons in the app."
  },
  {
    "title": "Recall training for puppies and adult dogs",
    "path": "/training/recall",
    "group": "Training",
    "summary": "Does your dog come running when you open the treat cupboard, but carry on sniffing when you call from the back door? Recall training teaches your dog to turn and come all the way back to you when they hear a cue such as “come” or “here”. The best place to begin is somewhere your dog already finds it easy to pay attention.",
    "paragraphs": [
      "The Puppy Pop Academy helps you practise recall in small steps. Start with a return from a few paces away at home, then build towards calling your dog back in the garden and on walks. Whether you’re teaching a puppy their first recall or helping an adult dog respond more consistently, you can choose a lesson that fits where you are today."
    ],
    "highlights": [
      "Why Recall Is the Most Important Skill You'll Teach",
      "Why Won't My Dog Come When Called?",
      "What if my dog doesn’t come when called?",
      "How to teach your dog to come when called"
    ],
    "seoTitle": "Dog Recall Training at Home | The Puppy Pop Academy",
    "seoDescription": "Teach your puppy or adult dog to come when called. Start recall training at home with reward-based lessons, then build up to practising around distractions."
  },
  {
    "title": "Toilet training for puppies and adult dogs",
    "path": "/training/toilet-training",
    "group": "Training",
    "summary": "One of the easiest toilet breaks to plan is the first one after a nap. When your puppy wakes, go with them to their usual toilet spot. Stay nearby and reward them as soon as they finish. That small routine gives your puppy a clear connection between where they went and what earned the reward. [RSPCA Knowledgebase](https://kb.rspca.org.au/categories/companion-animals/dogs/caring-for-my-dog/how-can-i-toilet-train-my-puppy-or-adult-dog)",
    "paragraphs": [
      "The Puppy Pop Academy’s toilet training lessons help you build that routine into your day. Whether you’re bringing home a new puppy or showing an adult rescue dog where to go, start with the part of the day that catches you out most often."
    ],
    "highlights": [
      "When Does a Puppy Need to Go to the Toilet?",
      "How to toilet train a puppy at home",
      "Puppy Toilet Training Schedule: A Sample Day",
      "What to do when toilet training goes off track"
    ],
    "seoTitle": "Puppy Toilet Training Guide | The Puppy Pop Academy",
    "seoDescription": "Toilet train your puppy or adult dog with a simple routine, well-timed rewards and fewer accidents. Step-by-step, reward-based guidance from day one."
  },
  {
    "title": "Crate Training: How to Help Your Dog Love Their Crate",
    "path": "/training/crate-training",
    "group": "Training",
    "summary": "Crate training teaches your dog to see their crate as a calm, safe place to rest. Done gently, with rewards and plenty of short practice, a crate can help with settling, sleep, toilet training and travel. It should never be used as punishment, or to shut a dog away for long periods.",
    "paragraphs": [
      "This guide covers choosing the right crate, a six-step method, how long is too long, and what to do when your puppy cries."
    ],
    "highlights": [
      "Why Crate Train Your Dog?",
      "Is crate training cruel?",
      "How to crate train your puppy step by step",
      "Choosing and Setting Up the Right Crate"
    ],
    "seoTitle": "Puppy Crate Training Guide | The Puppy Pop Academy",
    "seoDescription": "Crate train your puppy or adult dog the reward-based way. Choose the right crate, build up time slowly and make it a calm, safe space your dog loves."
  },
  {
    "title": "Loose lead walking for puppies and adult dogs",
    "path": "/training/lead-walking",
    "group": "Training",
    "summary": "Where does the lead first tighten on your usual walk? For one dog, it happens the moment the front gate opens. For another, the lead stays loose until they catch a scent near the letterbox. That first difficult spot tells you where to begin practising.",
    "paragraphs": [
      "**Loose** lead walking means your dog can move with you while the lead hangs in a gentle curve.** There’s room to look around, sniff and enjoy the walk. The Puppy Pop Academy’s reward-based lead walking lessons help you teach that skill a few steps at a time, starting somewhere familiar before you take it onto the footpath."
    ],
    "highlights": [
      "How to teach your dog to walk on a loose lead",
      "If your dog pulls as soon as the gate opens",
      "Common lead walking problems",
      "Lead walking FAQs"
    ],
    "seoTitle": "Loose Lead Walking for Dogs | The Puppy Pop Academy",
    "seoDescription": "Teach your dog to walk on a loose lead with The Puppy Pop Academy. Start at home, reward the first few steps and learn what to do when your dog pulls."
  },
  {
    "title": "Alone time training for puppies and adult dogs",
    "path": "/training/alone-time",
    "group": "Training",
    "summary": "Can you get up to make a cup of tea while your dog carries on resting? For some dogs, that ordinary moment is the first useful alone time lesson. For others, moving around the house is easy, but picking up the keys or closing the front door is where things get difficult.",
    "paragraphs": [
      "**Alone time training helps your dog feel comfortable during short periods apart.** With The Puppy Pop Academy’s reward-based lessons, you can start with a movement your dog already handles comfortably, practise it at home and use their response to decide what to try next."
    ],
    "highlights": [
      "What is alone time training?",
      "How to teach your dog to spend time alone",
      "What if my puppy cries when I leave the room?",
      "When to get help for separation distress"
    ],
    "seoTitle": "Alone Time Training for Dogs | The Puppy Pop Academy",
    "seoDescription": "Teach your puppy or dog to feel calm home alone with gentle, step-by-step training. Spot separation anxiety signs and get a personalised plan in the app."
  },
  {
    "title": "What does a calm dog look like?",
    "path": "/training/behaviour-and-calmness",
    "group": "Training",
    "summary": "A calm dog isn't a dog who's been told to freeze. It's a dog whose body and mind are both relaxed. They can lie down, switch off and watch the world go by, then bounce back into play when it's time.",
    "paragraphs": [
      "Signs your dog is relaxed:",
      "Calm is a life skill. A dog who can settle copes better with visitors, cafés, car trips, the vet and time at home alone."
    ],
    "highlights": [
      "Why do dogs get overexcited?",
      "Reading your dog's body language",
      "Build calm from the ground up",
      "How to teach your dog to settle on a mat"
    ],
    "seoTitle": "Teach Your Dog to Settle at Home | The Puppy Pop Academy",
    "seoDescription": "Help your puppy or adult dog settle on a mat, relax during meals and stay comfortable around visitors with reward-based training from The Puppy Pop Academy."
  },
  {
    "title": "What’s included in Puppy Pop Premium?",
    "path": "/premium/whats-included",
    "group": "Premium",
    "summary": "Puppy Pop Premium gives you access to additional reward-based training lessons and coaching for the skills you want to teach your dog. You can start with a plan shaped around your dog, ask LUX AI Coach about a tricky moment, or use camera guidance to take a closer look at an exercise.",
    "paragraphs": [
      "Here’s how each part of the Academy fits into a training session. Before subscribing, check the Premium offer in your app for the features and any usage limits included in your plan."
    ],
    "highlights": [
      "Premium lessons and training tools at a glance",
      "How Premium can help with a real training goal",
      "Questions about Puppy Pop Premium",
      "Choose Premium around your dog’s next lesson"
    ],
    "seoTitle": "What’s Included in Premium? | The Puppy Pop Academy",
    "seoDescription": "Explore Puppy Pop Premium’s personalised dog training, LUX AI coaching, camera guidance, video analysis and progress tracking. See what fits your dog’s goals."
  },
  {
    "title": "Puppy Pop Premium benefits for everyday dog training",
    "path": "/premium/benefits",
    "group": "Premium",
    "summary": "Being able to sit down for dinner while your dog settles on their mat might sound like a small win. If you’ve spent the last few evenings guiding them back to it, you know what a difference it would make.",
    "paragraphs": [
      "Puppy Pop Premium helps you work towards everyday goals like this. You can choose a lesson that fits your dog, ask LUX AI Coach about the part that’s proving tricky and pick up the same exercise next time with a clearer idea of what to try.",
      "[See what’s included in Puppy Pop Premium](/premium/whats-included)"
    ],
    "highlights": [
      "Why a plan beats piecing it together",
      "Know what to practise next",
      "Eight benefits of Premium",
      "1. You always know what to do next"
    ],
    "seoTitle": "Premium Benefits for Your Dog | The Puppy Pop Academy",
    "seoDescription": "See how Premium helps you train your dog with confidence: a personalised plan, LUX AI coaching, video feedback and progress you can see. Kind, reward-based."
  },
  {
    "title": "Can I try Puppy Pop Premium free for 3 days?",
    "path": "/premium/free-trial",
    "group": "Premium",
    "summary": "Monthly Membership may include a 3-day free trial. Open The Puppy Pop Academy, choose Monthly Membership and check the offer shown for your account. Availability depends on whether your app store offers the trial in your region and whether you’re eligible.",
    "paragraphs": [
      "If your purchase screen shows **3 days free**, check the first payment date and monthly renewal price before you confirm. An auto-renewing trial becomes a paid subscription at the price shown unless you cancel by your store’s deadline. [developer.apple.com](https://developer.apple.com/app-store/subscriptions/)"
    ],
    "highlights": [
      "Compare Puppy Pop Premium plans",
      "How do I know I’m starting a free trial?",
      "What should I try with my dog?",
      "How do I cancel before the first payment?"
    ],
    "seoTitle": "Puppy Pop Premium Free Trial | Monthly Plan & Pricing",
    "seoDescription": "Check whether you can try Puppy Pop Premium free for 3 days on Monthly Membership. Compare proposed plan prices, check eligibility and see how renewal works."
  },
  {
    "title": "Puppy Pop Premium subscription information",
    "path": "/subscription-information",
    "group": "Premium",
    "summary": "Choosing a Puppy Pop Premium membership? Open Premium in The Puppy Pop Academy to see which plans are available in your country or region. Before you subscribe, check the full price, currency and billing period shown for your store account.",
    "paragraphs": [
      "Already a member? Go straight to manage or cancel your subscription."
    ],
    "highlights": [
      "Compare Puppy Pop Premium plans",
      "Your subscription at a glance",
      "Premium plans and prices",
      "When will I be charged?"
    ],
    "seoTitle": "Puppy Pop Premium Subscription Plans, Pricing & Billing",
    "seoDescription": "Compare Puppy Pop Premium plans and trial terms. Learn how to check your renewal date, change plans, cancel or request a refund through Apple or Google Play."
  },
  {
    "title": "Puppy Pop Premium resources",
    "path": "/premium/resources",
    "group": "Premium",
    "summary": "What would you like help with today? Choose a reward-based lesson for a skill your dog is learning, find the right Academy tool for your next practice, or go straight to Premium membership help.",
    "paragraphs": [],
    "highlights": [
      "Find a lesson for an everyday training goal",
      "Choose the right tool for your training session",
      "A training note you can copy for LUX AI Coach",
      "Independent resources for dog owners"
    ],
    "seoTitle": "Puppy Pop Premium Resources | Dog Training Guides & App Help",
    "seoDescription": "Find a dog training lesson, get help with LUX AI Coach and camera tools, or manage your Puppy Pop Premium membership. Explore Academy guides and support."
  },
  {
    "title": "Meet LUX: Your AI Dog Training Coach",
    "path": "/meet-lux",
    "group": "Our story",
    "summary": "LUX is the AI training coach inside The Puppy Pop Academy app. Ask LUX a dog training question in your own words, any time of day, and get a clear, kind, step-by-step answer based on reward-based training. LUX helps with everyday problems, from puppy biting to pulling on the lead.",
    "paragraphs": [
      "Dog training questions don't keep office hours. They pop up at 6 am when your puppy has had another accident, halfway through a walk when your dog spots a cat, or late at night when nobody's settling. LUX is there for those moments, so you're never left guessing."
    ],
    "highlights": [
      "What is LUX?",
      "What you can ask LUX",
      "How LUX helps",
      "How to get the best answers from LUX"
    ],
    "seoTitle": "Meet LUX: Your AI Dog Training Coach | The Puppy Pop Academy",
    "seoDescription": "Meet LUX, the AI dog training coach in The Puppy Pop Academy app. Ask questions in your own words and get kind, step-by-step answers for your dog, any time."
  },
  {
    "title": "Our Training Philosophy: Kind, Reward-Based Training That Works",
    "path": "/training-philosophy",
    "group": "Our story",
    "summary": "The Puppy Pop Academy uses kind, reward-based training, also called positive reinforcement. We reward the behaviour we want, set dogs up to succeed and break every skill into small steps. We never use punishment, intimidation or prong, choke or shock collars, and we always put a dog's health and wellbeing first.",
    "paragraphs": [
      "This page explains what we believe and why. It's the foundation for every training plan, lesson and LUX answer in the app."
    ],
    "highlights": [
      "Why we choose reward-based training",
      "Our seven training principles",
      "What our philosophy means in the app",
      "Common questions about reward-based training"
    ],
    "seoTitle": "Our Reward-Based Training Philosophy | The Puppy Pop Academy",
    "seoDescription": "How The Puppy Pop Academy trains dogs: kind, reward-based methods backed by science, small daily steps and no harsh tools. See what it means for your dog."
  },
  {
    "title": "About The Puppy Pop Academy",
    "path": "/about",
    "group": "Our story",
    "summary": "The Puppy Pop Academy is a dog training app from The Puppy Pop, an Australian pet brand. It gives dog owners around the world a personalised training plan, LUX the AI training coach, video feedback and progress tracking, all built on kind, reward-based methods that fit into everyday life.",
    "paragraphs": [
      "Whether you've just brought home a new puppy, adopted a rescue or want a calmer walk with the dog you've had for years, we're here to help you build good habits one small step at a time."
    ],
    "highlights": [
      "Our mission: kind dog training that fits real life",
      "Part of The Puppy Pop family",
      "What we believe",
      "What The Puppy Pop Academy does"
    ],
    "seoTitle": "About Us: Kind Dog Training App | The Puppy Pop Academy",
    "seoDescription": "Meet The Puppy Pop Academy, the reward-based dog training app from The Puppy Pop. Personalised plans, LUX the AI coach and kind methods for dogs everywhere."
  },
  {
    "title": "The Puppy Pop Academy FAQs",
    "path": "/faqs",
    "group": "Our story",
    "summary": "Choosing your puppy’s first lesson? Wondering whether to film an exercise or how much Premium costs in your country? Pick the topic that matches what you need today.",
    "paragraphs": [
      "[Getting started](/faqs) · [Everyday training](/faqs) · [LUX, camera and progress](/faqs) · [Premium and billing](/faqs) · [Downloads and privacy](/faqs)"
    ],
    "highlights": [],
    "seoTitle": "Dog Training App FAQs | The Puppy Pop Academy",
    "seoDescription": "Find answers about Academy lessons, LUX AI Coach, camera tools, Premium trials and subscriptions. Get help with your account or your next training session."
  },
  {
    "title": "What to Do When Your Dog Pulls at the Start of a Walk",
    "path": "/guides/dog-pulls-at-start-of-walk",
    "group": "Guides",
    "summary": "You’re still turning the key when the lead goes tight. By the second corner, your dog is strolling beside you. If that sounds familiar, the most useful part of tomorrow’s walk to practise might be the few steps between your front door and the first interesting smell.",
    "paragraphs": [
      "**Start just before the place your dog usually pulls. Reward one or two steps while the lead is** still loose, then give your dog a chance to move forward or sniff. Loose-lead walking, also called loose-leash walking, leaves room for your dog to explore. They can walk a little ahead of you and still leave a curve in the lead."
    ],
    "highlights": [
      "Find the first place the lead goes tight",
      "Rehearse the first few steps",
      "Let the sniff be the reward",
      "What would progress look like on your street?"
    ],
    "seoTitle": "Dog Pulling at the Start of Walks? | The Puppy Pop Academy",
    "seoDescription": "Does your dog pull as soon as you leave home? Find the first tight-leash moment, practise a few loose steps and use sniff breaks to reward calmer walking.",
    "excerpt": "Before you change your whole walking route, notice the first place the lead goes tight. That spot tells you where to start practising tomorrow."
  },
  {
    "title": "When Should You Reward Your Dog During Training?",
    "path": "/guides/when-to-reward-your-dog",
    "group": "Guides",
    "summary": "Ask your puppy to sit and watch what happens when you reach for a treat. Their bottom touches the floor. Your hand goes into your pocket. By the time it comes out, your puppy is standing on tiptoe. Which part of that sequence earned the biscuit?",
    "paragraphs": [
      "**Reward the action you want as it happens or immediately afterwards. For a sit, that’s the** instant your dog’s bottom touches the floor. Have the treat within reach before you ask. If you need a moment to get it to your dog, a short word such as “yes” can tell them exactly what earned it."
    ],
    "highlights": [
      "What does “yes” mean to your dog?",
      "Try the timing with a sit your dog already knows",
      "Three moments you can catch today",
      "What if my dog only listens when they see food?"
    ],
    "seoTitle": "When to Reward Your Dog in Training | The Puppy Pop Academy",
    "seoDescription": "Learn when to give your dog a treat, how to use a marker word and where to place the reward so your puppy or adult dog knows which action earned it.",
    "excerpt": "Your puppy sits, then jumps up for the treat. Learn how to mark the sit, move your hand and deliver the reward while the lesson is still clear."
  },
  {
    "title": "Why Does My Dog Come When Called at Home but Ignore Me Outside?",
    "path": "/guides/why-your-dog-ignores-recall-outside",
    "group": "Guides",
    "summary": "Your dog trots in from another room when you call. Outside, from half that distance, they carry on sniffing a patch of grass. It’s the same dog, the same voice and the same word. So what changed?",
    "paragraphs": [
      "**Coming when called outdoors asks your dog to leave something interesting to get back to** **you. At home, they’ve had plenty of practice doing that. In a garden, yard or park, a new scent** can make even a two-step return difficult. Make your first outdoor attempt shorter than the one your dog can already manage indoors."
    ],
    "highlights": [
      "Notice what your dog does after you call",
      "Try a two-step outdoor recall",
      "Give coming back more than one ending",
      "How will you know when to make it harder?"
    ],
    "seoTitle": "Why Your Dog Ignores Recall Outside | The Puppy Pop Academy",
    "seoDescription": "Does your dog come indoors but ignore you outside? Try a short recall game, learn when to give the cue and build up to practising around distractions.",
    "excerpt": "A dog who comes running across the kitchen may struggle a few steps from the back door. Find the point where recall breaks down and try an easier return."
  },
  {
    "title": "Support",
    "path": "/support",
    "group": "Support",
    "summary": "Find the right next step for an app, lesson, subscription or training question.",
    "paragraphs": [
      "This demo does not have a verified support inbox or contact address. Legal and support details are awaiting owner confirmation."
    ],
    "highlights": [
      "Browse the supplied FAQs",
      "Use the store account for subscription support",
      "Contact details pending confirmation"
    ],
    "seoTitle": "Support | The Puppy Pop Academy",
    "seoDescription": "Support information is awaiting owner confirmation."
  }
];

export const indexes = [
  { title: "Features", path: "/features", group: "Features", summary: "Explore the tools and training support available across the Academy." },
  { title: "Training Library", path: "/training", group: "Training", summary: "Browse training topics by the skills you want to practise." },
  { title: "Guides", path: "/guides", group: "Guides", summary: "Read practical answers to common dog-training questions." },
  { title: "Premium", path: "/premium", group: "Premium", summary: "Explore Puppy Pop Premium and check current in-app terms." },
  { title: "Our Story", path: "/our-story", group: "Our story", summary: "Learn about the Academy and its reward-based training approach." },
];

export const goals = [
  ["Help a new puppy settle into life at home", "Puppy Training", "/training/puppy-training"],
  ["Practise coming back when called", "Recall Training", "/training/recall"],
  ["Build a consistent routine for toilet breaks", "Toilet Training", "/training/toilet-training"],
  ["Help your dog feel comfortable in their crate", "Crate Training", "/training/crate-training"],
  ["Enjoy a calmer walk on a loose lead", "Lead Walking", "/training/lead-walking"],
  ["Introduce short periods of time apart", "Alone Time", "/training/alone-time"],
] as const;
