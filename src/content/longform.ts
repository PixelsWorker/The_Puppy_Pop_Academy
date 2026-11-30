export type ArticleDetail = {
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs?: { question: string; answer: string }[];
};

export const longform: Record<string, ArticleDetail> = {
  "/features/personalised-training": {
    sections: [
      { heading: "What makes the training personal?", paragraphs: ["Two owners can choose the same goal and need different first steps. A young puppy learning what a lead feels like is in a different place from an adult dog who walks calmly until another dog appears.", "The Academy's recommendations use details such as your dog's age, experience and chosen goal to suggest a place to begin. You can follow a suggestion or browse the Training Library and choose a lesson yourself."] },
      { heading: "Choose a goal you can picture", paragraphs: ["A specific goal gives you something observable to practise. Instead of “behave better”, try “walk from the front door to the gate with a loose lead”. If your dog can do a skill in one setting, that is useful information for choosing what comes next.", "For a recently adopted dog, start with what you have noticed since they came home. You do not need to know their full history to choose a kind, achievable exercise."] },
      { heading: "Make a lesson part of your routine", paragraphs: ["Choose a moment that already happens, such as clipping on the lead, going outside after a nap or calling your dog across the garden. Keep practice short and have a reward your dog enjoys ready.", "If an exercise raises a question, ask LUX AI Coach what to try next. Progress Tracking can help you return to completed lessons. Availability of these app tools depends on the current release and plan."] },
    ],
    faqs: [
      { question: "What information do I need to get started?", answer: "Start with your dog's age, what they already know and one everyday goal. A simple observation such as “comes in the kitchen but not the garden” is enough to begin." },
      { question: "Can I use this with a rescue dog if I don't know their history?", answer: "Yes. Choose a starting point based on what you can observe now, and let your dog get comfortable before increasing the challenge." },
      { question: "Can I choose my own lesson?", answer: "Yes. Follow a recommendation or browse the Training Library and select a topic that fits your priority." },
      { question: "How is Personalised Training different from LUX AI Coach?", answer: "Personalised Training helps you choose a lesson. LUX is for questions that arise while you practise a lesson." },
      { question: "Can I repeat a lesson?", answer: "Yes. Revisit a lesson whenever it helps, including when a familiar skill becomes harder in a new setting." },
      { question: "How long does it take to see results?", answer: "It varies with the dog, skill and practice. Short, consistent sessions can help you notice small changes over time." },
      { question: "Is a personalised plan included for free?", answer: "Plan inclusions and prices may vary. Check the current offer and terms shown in the app store before subscribing." },
    ],
  },
  "/features/lux-ai-coach": {
    sections: [
      { heading: "How to ask LUX about a training session", paragraphs: ["You do not need a training term for what happened. Describe what you wanted your dog to do, what they actually did and what you would like help with.", "For example: “I wanted my puppy to settle on the mat while I made dinner. They took a treat, then followed me to the bench. What is one smaller step to practise?” A focused question gives you something concrete to watch for next time."] },
      { heading: "Use follow-up questions", paragraphs: ["Suppose you are practising loose lead walking in the driveway. If your dog was comfortable until a neighbour opened a gate, add that detail. Ask what could make the next session easier when there is movement nearby.", "You can also ask what signs would show that a step is comfortable enough. Use the answer as an idea to consider, not a diagnosis or a guarantee. AI can make mistakes; use your judgment and check health or serious behaviour concerns with your vet."] },
      { heading: "When a visual might help", paragraphs: ["Start with a written question. Where your app version supports visual input, a photo or video can add context. Do not include addresses, other people or private details you do not want processed.", "Use Train With Camera for supported guidance during practice, or Video Analysis to review supported footage afterwards. Availability, usage allowances and data handling are governed by the current app experience and Privacy Policy."] },
      { heading: "What LUX can and cannot do", paragraphs: ["LUX is an AI coach for everyday training questions. It is not a veterinarian, emergency service or replacement for a qualified trainer or behaviour professional when a problem is serious.", "For injury, illness, possible poisoning, a sudden behaviour change, aggression or severe anxiety, contact your veterinarian or an emergency clinic. Expanded coaching access and supported inputs can depend on the app version and plan."] },
    ],
    faqs: [
      { question: "Can I ask LUX without uploading a photo or video?", answer: "Yes. Describe where you practised, what you asked your dog to do and what happened." },
      { question: "Is LUX suitable for adult dogs as well as puppies?", answer: "The feature is intended for everyday training questions at different life stages. Describe what your dog can comfortably do today." },
      { question: "Can LUX tell me why my dog's behaviour suddenly changed?", answer: "A sudden change, signs of pain, aggression or severe anxiety needs individual assessment. Contact your vet." },
      { question: "Is LUX included with Premium?", answer: "Coaching access and limits can vary by plan and app release. Check the current in-app offer." },
      { question: "What should I do in an emergency?", answer: "Contact a veterinarian or emergency veterinary clinic immediately. Do not wait for an app response." },
      { question: "Is LUX a real person?", answer: "No. LUX is an AI feature in the Academy app." },
      { question: "Is AI coaching unlimited?", answer: "No unlimited access is promised here. Check the current usage allowances shown in the app." },
    ],
  },
  "/features/train-with-camera": {
    sections: [
      { heading: "Set up before you invite your dog", paragraphs: ["Choose one small skill and place the phone on a stable surface where it cannot be knocked over. Check the view before beginning. For a puppy exercise, keep your hands and the floor in view; for a walk, leave room to see several steps and the lead.", "Have rewards ready and read the on-screen instructions first so you can focus on your dog. Pause between attempts if you need to check the screen."] },
      { heading: "Keep the goal observable", paragraphs: ["A useful practice goal might be “three steps together while the lead stays loose”. During a recall exercise, frame both the starting place and the point where your dog returns.", "Notice when the exercise becomes difficult. If the lead tightens near the gate, practise further away. If your dog loses interest across the room, begin closer. Make one small adjustment at a time."] },
      { heading: "Camera practice or video review?", paragraphs: ["Train With Camera is designed for supported guidance while you practise. Video Analysis is for supported footage you have already recorded. If you have a question you can describe in words, LUX AI Coach may be another place to start.", "The exact camera capabilities described in the supplied brief, including command detection and reward-timing feedback, require release-build verification. Do not rely on this demo to confirm device support or feature availability."] },
      { heading: "Privacy and safety", paragraphs: ["Grant camera access only when you choose to use the feature, and manage permissions in your device settings. Review the Academy Privacy Policy before sharing recordings.", "Keep your phone secure and out of your dog's reach. Check the background for other people, home addresses or details you do not want included."] },
    ],
    faqs: [
      { question: "Do I need to film every training session?", answer: "No. You can read a lesson, put the phone away and practise together." },
      { question: "How is this different from Video Analysis?", answer: "Train With Camera is used during a supported exercise. Video Analysis reviews supported footage after recording." },
      { question: "Where should I put my phone?", answer: "Use a stable surface, keep the phone out of reach and frame the part of the exercise you want to observe." },
      { question: "Does it work on every phone?", answer: "Device and release compatibility must be confirmed in the app. Check current availability before relying on it." },
    ],
  },
  "/features/video-analysis": {
    sections: [
      { heading: "Choose a clip that shows the whole attempt", paragraphs: ["Start just before the cue and keep recording until after your dog responds. For a question about reward timing, include your hands and your dog. For walking, include the lead and enough room to see several steps.", "Choose an ordinary attempt, even if it did not go as expected. The moment that puzzled you may be the most useful one to review."] },
      { heading: "Review one question at a time", paragraphs: ["Before submitting supported footage in the app, decide what you want to understand. “When did my dog first move off the mat?” is easier to investigate than “Why won't my dog settle?”", "Watch the moment again and choose one adjustment for the next practice. For example, have a reward ready and offer it while your dog is still on the mat. Change one thing so you can observe what happens."] },
      { heading: "What to include in a useful clip", paragraphs: ["For loose lead walking, include you, your dog and the lead. For recall, show the starting point, cue and return. For a puppy exercise, keep your cueing hand and reward delivery visible.", "A stable phone position and a short clip focused on one familiar exercise can make review easier. Avoid filming other people or private information in the background."] },
      { heading: "Video Analysis and the other tools", paragraphs: ["Use Train With Camera for supported help during practice. Choose Video Analysis when you already have a supported recording. Ask LUX AI Coach when a written description and a follow-up question are enough.", "Supported formats, processing, usage limits, availability and privacy terms must be checked in the current app and plan. This page does not promise that every video can be analyzed."] },
    ],
    faqs: [
      { question: "What should I record first?", answer: "Choose one familiar exercise and frame the cue, your dog and the response you want to understand." },
      { question: "Does the clip need to show a perfect session?", answer: "No. An ordinary attempt can help you focus on what happened and choose one change." },
      { question: "What video formats are supported?", answer: "Check the current app upload instructions; supported formats and limits are release-specific." },
      { question: "Is Video Analysis available on every plan?", answer: "Check the current plan and in-app feature list. Availability and usage allowances may vary." },
    ],
  },
  "/features/progress-tracking": {
    sections: [
      { heading: "Look back at lessons you have completed", paragraphs: ["Your training history can help you return to a lesson after a break or remember which skills you have been practising. A record of lessons is one part of the picture; your dog's response in today's setting is another.", "Notice what you can see: where you practised, what cue you used and what happened next. “My dog turned towards me when I called from the back door” is a useful observation."] },
      { heading: "Choose what to practise next", paragraphs: ["If a skill still takes effort, repeat the same exercise in a setting where your dog can succeed. When it feels comfortable, change one thing, such as adding a little distance or a mild distraction.", "Progress is not always a straight line. A dog may find recall easy in the kitchen and harder in the garden. Returning to an earlier step is part of learning, not a setback."] },
      { heading: "Celebrate small changes", paragraphs: ["Progress might mean your dog responds to a cue sooner, settles into a familiar routine or practises a skill in a new place. Your own timing and observation can improve too.", "Achievements and progress displays depend on what is available in the current app release. Use your notes and training history together to decide what seems helpful."] },
    ],
    faqs: [
      { question: "What counts as progress?", answer: "Look for a change you can observe in the exercise, routine or setting you are practising." },
      { question: "Should I move on after completing a lesson?", answer: "Repeat a lesson if your dog still needs practice. If it feels comfortable, change one element gradually." },
      { question: "What if my dog has a difficult day?", answer: "Make the exercise easier, take a break or return to a familiar skill. Learning can vary from day to day." },
    ],
  },
  "/training": {
    sections: [
      { heading: "Browse by the moment you want to change", paragraphs: ["The Training Library brings together reward-based topics including puppy foundations, recall, toilet and crate routines, lead walking, alone time and calm behaviour. Choose the situation that is most useful to work on today.", "A dog who pulls from the front gate may need a different first exercise from a dog who walks calmly until a distraction appears. Start with the point where your routine becomes difficult."] },
      { heading: "Use one lesson in everyday life", paragraphs: ["Choose an observable goal, read the exercise first and have a reward your dog enjoys within reach. Practise in a familiar place where your dog can focus.", "Reward the moment you want to see again. If the exercise still takes effort, repeat it. If it feels comfortable, change one thing at a time. The public guides here are separate from the in-app Training Library; current in-app lessons depend on the release."] },
      { heading: "Not sure where to start?", paragraphs: ["New puppy at home? Look at puppy foundations, toilet routines and comfortable crate introductions. Pulling on walks? Begin with lead walking. Recall that works indoors but not outside? Practise a shorter return in a secure, quieter setting.", "If you need help choosing a lesson, explore Personalised Training. If you are worried about pain, sudden behaviour changes, severe anxiety or aggression, consult your veterinarian."] },
    ],
    faqs: [
      { question: "Can I start with an adult or rescue dog?", answer: "Yes. Choose a topic based on what you observe today, regardless of the dog's age or previous training." },
      { question: "Do I have to follow the topics in order?", answer: "No. Start with the skill that matters most to your current routine." },
      { question: "What if a lesson feels harder outside?", answer: "Distance, movement and smells can change an exercise. Return to an easier setting and adjust one thing at a time." },
      { question: "Where can I see how tools work together?", answer: "Read How It Works for the walkthrough and check Premium for current plan details." },
    ],
  },
  "/training/puppy-training": {
    sections: [
      { heading: "Start with the routines your puppy already has", paragraphs: ["A new puppy has a lot to learn about home, people, rest and daily routines. Start with small moments you can repeat, such as responding to their name, settling after play or going outside after a nap.", "Keep practice short and positive. A few focused minutes can be enough; stop while your puppy is still interested and allow plenty of sleep and quiet time."] },
      { heading: "Make new experiences feel safe", paragraphs: ["Let your puppy explore at a comfortable pace. Pair new sounds, surfaces and handling with something they enjoy, and give them the option to move away when they need a break.", "Reward the behaviour you want to see again. Food, a toy, play or gentle attention can work depending on the puppy and the moment. Avoid frightening or forceful training methods."] },
      { heading: "Build a foundation one step at a time", paragraphs: ["Toilet breaks, name response, gentle handling and calm settling are useful early topics. Choose one priority that will make today easier and return to it regularly.", "Puppies develop at different rates. Ask your veterinarian about health, vaccination, nutrition or behaviour concerns, and use an appropriately qualified reward-based professional when you need individual support."] },
    ],
    faqs: [
      { question: "What should I teach first?", answer: "Choose a simple skill your puppy can practise today, such as turning toward their name or following you for a few steps." },
      { question: "How long should a puppy session be?", answer: "Keep it brief and end while your puppy is still engaged. A few relaxed repetitions can be enough." },
      { question: "Can an older puppy start here?", answer: "Yes. Choose a topic based on what your puppy knows and what would help your household now." },
    ],
  },
  "/training/recall": {
    sections: [
      { heading: "Begin where your dog can succeed", paragraphs: ["Start a few steps apart in a quiet room or secure enclosed area. Say your recall cue once in a friendly voice, give your dog time to turn and reward them close to you when they arrive.", "After the reward, let your dog return to exploring when it is safe. Coming back does not always have to mean the fun is over."] },
      { heading: "Make outdoor practice easier", paragraphs: ["A garden has smells, birds and movement that may be more interesting than the same cue indoors. Begin at a shorter distance than your dog can manage at home and choose a quiet moment between distractions.", "Near roads, keep your dog on lead. In suitable spaces, a long training line attached to a well-fitting harness can give room to practise safely. Follow local leash and off-leash rules."] },
      { heading: "If the call goes unanswered", paragraphs: ["Notice whether your dog keeps sniffing, glances then returns to a scent, or comes close but stops out of reach. Move closer, make the next attempt easier and use a reward your dog enjoys.", "Avoid repeating the cue louder from the same place. Reset calmly and practise at a distance where your dog can respond."] },
    ],
    faqs: [
      { question: "When can I start puppy recall practice?", answer: "Start with a short, enjoyable game at home once your puppy is comfortable practising with you." },
      { question: "Can an adult rescue dog learn recall?", answer: "Yes. Begin in a familiar, secure setting and find a reward your dog values." },
      { question: "How do I know recall is improving?", answer: "Look for a repeatable return in the same setting before increasing distance or distractions." },
      { question: "What if my dog ignores the cue?", answer: "Calmly move closer and reset at an easier distance. Keep the lead on near roads and hazards." },
    ],
  },
  "/training/toilet-training": {
    sections: [
      { heading: "Plan regular opportunities", paragraphs: ["Puppies often need to go after waking, eating, drinking, playing and before bed. Take them to an accessible, suitable toilet area and stay with them while they sniff.", "Notice the routines that work. If accidents often happen after afternoon play, offer a break when the game ends. A brief note can help the household spot patterns."] },
      { heading: "Reward in the right place", paragraphs: ["Offer praise and a reward soon after your dog finishes in the chosen area. Keep a treat nearby so you do not have to leave your puppy while you fetch it.", "If an accident happens indoors, clean it calmly with a pet-safe product and review what happened beforehand. Scolding can make a dog worried about toileting around you."] },
      { heading: "When progress changes", paragraphs: ["An adult dog may need time to learn a new home's route and routine. Make the toilet area easy to reach and reward success as you would with a puppy.", "If a reliably house-trained dog suddenly has accidents, urinates more often or seems uncomfortable, contact your veterinarian. A change in toileting can have a medical cause."] },
    ],
    faqs: [
      { question: "How long does toilet training take?", answer: "It varies. Look for routines becoming more predictable and reward successful trips as you practise." },
      { question: "Can I toilet train a puppy in an apartment?", answer: "Yes. Choose a consistent accessible area and plan for the time needed to reach it." },
      { question: "Can I use a cue word?", answer: "You can say a short phrase quietly as your dog begins toileting in the right place, then reward when they finish." },
      { question: "How do I help an adult rescue dog?", answer: "Show them the route and area from the start, offer regular chances and reward success while they learn the new routine." },
      { question: "My trained dog has started having accidents. What now?", answer: "Contact your vet, especially if the change is sudden or your dog seems uncomfortable." },
    ],
  },
  "/training/crate-training": {
    sections: [
      { heading: "Make the crate a comfortable choice", paragraphs: ["Begin with the door secured open so your dog can approach, investigate and leave freely. Make the area comfortable and reward relaxed interest without pushing your dog inside.", "If your dog hesitates, place a reward near the entrance and give them time. Move it gradually only if they remain comfortable."] },
      { heading: "Build duration gradually", paragraphs: ["Once your dog chooses to enter and relaxes with the door open, practise very brief moments with the door moving or closing, then open it again before your dog becomes worried.", "Keep sessions short and positive. Do not use the crate as punishment or leave a dog confined longer than is appropriate for their age, health and needs."] },
      { heading: "Watch your dog's comfort", paragraphs: ["A dog who paws, pants, cries intensely or tries to escape may be distressed. Return to an easier step and consider whether a crate is appropriate for this dog.", "For severe distress or difficulty being left alone, talk with your veterinarian or a qualified reward-based behaviour professional."] },
    ],
    faqs: [
      { question: "Should I close the crate door straight away?", answer: "No. First let your dog become comfortable entering and resting with the door open." },
      { question: "Can the crate be used as punishment?", answer: "No. The crate should remain a safe, comfortable place." },
      { question: "What if my dog seems distressed?", answer: "Stop, return to a smaller step and seek individual professional guidance if distress continues." },
    ],
  },
  "/training/lead-walking": {
    sections: [
      { heading: "Find the first place the lead goes tight", paragraphs: ["Notice what happens just before the pulling starts. It may be the front door, apartment lift, gate or a place where your dog expects to meet another dog.", "Choose a recognisable landmark before that moment. Practise on a quiet stretch where your dog can already walk with you comfortably."] },
      { heading: "Rehearse a few easy steps", paragraphs: ["Clip on the lead indoors and have a reward ready. Walk a couple of steps together and offer the reward beside your leg while the lead still has a curve.", "If the lead tightens, pause where it is safe. Wait for slack or move to an easier area. If a nearby dog or vehicle makes your dog uncomfortable, create more distance."] },
      { heading: "Let exploration be rewarding", paragraphs: ["If your dog wants to sniff a tree, begin far enough away that you can approach together on a loose lead. After a few comfortable steps, use a release cue and walk over to sniff when it is safe.", "Progress may be the lead staying loose only as far as the gate today. Once that stretch feels familiar, choose the next landmark."] },
    ],
    faqs: [
      { question: "Should I stop every time my dog pulls?", answer: "Pause when it is safe and reset at an easier distance. If you stop every few steps, move practice to a quieter stretch." },
      { question: "Can sniffing be a reward?", answer: "Yes. The chance to explore can reward a few comfortable steps on a loose lead." },
      { question: "What if walks feel unsafe?", answer: "Choose a calmer environment and seek individual guidance from a qualified reward-based trainer." },
    ],
  },
  "/training/alone-time": {
    sections: [
      { heading: "Begin with a separation your dog finds easy", paragraphs: ["Your dog may stay relaxed while you sit nearby but become worried when you move away. Start with a tiny change, such as standing and sitting again while your dog remains comfortable.", "Increase distance or time gradually, returning before your dog becomes distressed. Let your dog's response guide the next step."] },
      { heading: "Set up for calm practice", paragraphs: ["Choose a quiet time, make sure your dog has had appropriate activity and rest, and use a comfortable familiar area. Keep departures and returns low-key.", "Do not leave a distressed dog to “cry it out”. If your dog panics, vocalises persistently, damages exits or cannot settle, stop and consult your veterinarian."] },
      { heading: "Get individual support when needed", paragraphs: ["Difficulty being alone can be distressing for both dogs and owners. A veterinarian can check for health factors and advise about a qualified behaviour professional.", "The Academy offers general educational material. It cannot assess an individual dog or replace veterinary or hands-on behaviour support."] },
    ],
    faqs: [
      { question: "How do I start alone-time practice?", answer: "Begin with a brief separation your dog can handle comfortably, then return before distress begins." },
      { question: "What if my dog panics when I leave?", answer: "Speak with your vet and seek qualified behaviour support. Do not force longer absences as practice." },
      { question: "Can a crate solve separation distress?", answer: "A crate is not a universal solution and may increase distress for some dogs. Get individual advice." },
    ],
  },
  "/training/behaviour-and-calmness": {
    sections: [
      { heading: "Look for the situation behind the behaviour", paragraphs: ["Behaviour is communication. Notice what happens before and after barking, jumping, chewing or pulling. Your dog may be worried, excited, tired, under-stimulated or unsure what to do.", "Consider the dog's needs and the environment as well as the behaviour you want to change. A quieter place, more distance or a rest can make a new response easier to learn."] },
      { heading: "Reward calm choices", paragraphs: ["Choose one situation, such as resting on a mat while you prepare dinner. Reward your dog for settling there, and make the exercise easier if they keep getting up.", "For visitors, begin with one familiar person and enough distance for your dog to stay comfortable. Build up gradually rather than asking for a long greeting straight away."] },
      { heading: "Prioritise health and safety", paragraphs: ["Sudden behaviour changes can have a medical cause. If your dog seems unwell, in pain, severely anxious or aggressive, pause training and speak with your vet.", "Use gates, leads and distance to keep people and dogs safe while you seek professional guidance. Do not use intimidation or aversive equipment."] },
    ],
    faqs: [
      { question: "How do I help my dog settle when visitors arrive?", answer: "Start in a calm setting, reward settling at a comfortable distance and practise with one familiar visitor." },
      { question: "Should I punish barking or jumping?", answer: "Focus on the situation and teach a safe alternative with rewards. Seek professional help for serious concerns." },
      { question: "When should I ask a vet for help?", answer: "Contact your vet for sudden changes, pain, severe anxiety or aggression." },
    ],
  },
  "/premium/whats-included": {
    sections: [
      { heading: "Explore the current plan in your app", paragraphs: ["Puppy Pop Premium materials describe additional training content and selected app tools, including personalised plans and expanded coaching. The actual offer, usage allowances and availability can depend on the app version, region and store.", "Before subscribing, review the exact features and renewal terms shown on the purchase screen. This website does not state unverified prices or promise that every tool is available to every subscriber."] },
      { heading: "Compare features with your goals", paragraphs: ["Think about what would help your routine: more lesson structure, coaching questions, camera-assisted practice or reviewing supported footage. Check each feature's description and limits in the current offer.", "You can learn about individual tools on the Academy feature pages. Availability and included access should be confirmed in your store before purchase."] },
      { heading: "Manage your subscription", paragraphs: ["Subscriptions are billed and managed by the store account used to purchase them. Check that account for renewal dates, cancellation steps and purchase history.", "Store policies determine refunds and eligibility. Keep your purchase confirmation and use the relevant Apple or Google support process if you need help."] },
    ],
    faqs: [
      { question: "What is included with Premium?", answer: "Review the current in-app offer for the exact features, limits and plan terms available to you." },
      { question: "Are AI tools unlimited?", answer: "No unlimited use is promised. Check any usage allowances in your current plan details." },
      { question: "Where can I see the price?", answer: "The app store purchase screen shows the current local price and billing period before confirmation." },
    ],
  },
  "/premium/benefits": {
    sections: [
      { heading: "Choose support that fits your routine", paragraphs: ["Premium is intended for owners who want to explore additional training content and selected app tools. The supplied materials describe personalised lessons, LUX coaching, camera practice, video feedback and progress features.", "Check the current purchase screen to see which tools are part of your plan and whether usage limits apply. Feature access can vary by platform and release."] },
      { heading: "Build habits you can repeat", paragraphs: ["Choose one everyday goal and use a lesson as a guide. Keep practice short and review what your dog found easy or difficult before deciding what to try next.", "An app can help organize practice, but it cannot guarantee an outcome. Dogs learn at different rates and serious behaviour or health concerns need professional advice."] },
    ],
    faqs: [
      { question: "Does Premium guarantee training results?", answer: "No. Results depend on the dog, skill, environment and practice; the Academy cannot guarantee an outcome." },
      { question: "Do features work on all devices?", answer: "Check the current store listing and in-app offer for device and release availability." },
    ],
  },
  "/premium/free-trial": {
    sections: [
      { heading: "Check whether an offer is available to you", paragraphs: ["The supplied project copy describes a possible three-day trial with Monthly Membership. A trial is available only if the store presents it for your account and region and you meet its eligibility rules.", "Do not rely on a trial being offered. Before confirming, check that the purchase screen explicitly lists the trial duration and the date and price of the first charge."] },
      { heading: "Know when billing begins", paragraphs: ["Some trials renew automatically into a paid subscription unless cancelled before the store's deadline. Read the current terms and set a reminder if you choose to start.", "Cancel through the same Apple or Google account that started the subscription. Store controls determine when access ends and whether a refund is available."] },
    ],
    faqs: [
      { question: "Is a free trial guaranteed?", answer: "No. The store decides whether an offer is available and whether your account is eligible." },
      { question: "What happens when a trial ends?", answer: "If it renews automatically, the store may charge the displayed renewal price unless you cancel by the listed deadline." },
      { question: "How do I cancel?", answer: "Use the subscription settings for the Apple or Google account that made the purchase." },
    ],
  },
  "/subscription-information": {
    sections: [
      { heading: "Check the terms where you subscribe", paragraphs: ["The Academy's supplied materials describe weekly, monthly and annual plan options, but exact availability and prices must be read in your app store. Prices are shown in the store's local currency before purchase.", "Check the billing frequency and total due for the full period. An annual plan is typically billed for the annual amount shown, not as twelve separate monthly payments; rely on the exact store wording for your offer."] },
      { heading: "Renewals, cancellations and refunds", paragraphs: ["Auto-renewing plans continue unless cancelled according to the store's instructions and deadline. Manage a plan in the account that purchased it, then check its status to confirm the end date.", "Apple and Google control their billing and refund processes. Eligibility depends on the purchase and the rules that apply in your region."] },
      { heading: "If Premium features remain locked", paragraphs: ["First confirm that the subscription is active in the store account used to pay and that the current plan includes the feature. Check whether you are signed into the expected app account and try the app's restore or refresh option if available.", "If you contact support, share the plan name, store and feature involved. Never send a password or full payment card details."] },
    ],
    faqs: [
      { question: "How much does Premium cost in my country?", answer: "The current local price is shown in the purchase screen in your app store." },
      { question: "Does an annual plan bill monthly?", answer: "Check the billing period shown. An annual offer generally displays the total due for its annual period." },
      { question: "Where do I cancel?", answer: "Use the subscription settings of the Apple or Google account that processed the payment." },
      { question: "How do I request a refund?", answer: "Start with the store that processed your purchase and follow its refund process." },
    ],
  },
  "/premium/resources": {
    sections: [
      { heading: "Find a resource for today's goal", paragraphs: ["Use the Training Library to explore a topic such as recall or toilet routines. The public Dog Training Guides answer specific questions and can be read without entering the app.", "Premium resources refer to additional in-app material described in supplied copy. Check the current plan screen to see which resources are included in your account."] },
      { heading: "Keep useful information together", paragraphs: ["Choose a lesson, note what you practised and revisit it when you have another opportunity. A familiar exercise can be more useful than adding several new topics at once.", "For health, safety or serious behaviour questions, use a qualified professional. Online articles and app materials provide general education, not an individual assessment."] },
    ],
    faqs: [
      { question: "Are public guides the same as in-app lessons?", answer: "No. Public guides are website articles; the in-app Training Library is a separate app resource." },
      { question: "Do I need Premium to read the website guides?", answer: "No subscription is required to read the public pages on this website." },
    ],
  },
  "/our-story/meet-lux": {
    sections: [
      { heading: "A coach for everyday questions", paragraphs: ["LUX is the AI Coach feature inside The Puppy Pop Academy app. Owners can describe everyday training moments in their own words and ask for ideas about what to try next.", "Questions can be specific: “My puppy follows the treat into a sit, then stands when I reach for another. When should I reward?” Add your dog's age, what you tried and how they responded for useful context."] },
      { heading: "Ask clearly and follow up", paragraphs: ["Ask about one situation at a time. Include where it happened and what your dog did before and after the cue. If a suggestion does not fit, explain what happened and ask for a simpler step.", "LUX is an AI system and may make mistakes. Do not use advice that seems unsafe or unkind. It is not a vet, emergency service or substitute for a qualified professional when problems are serious."] },
      { heading: "Privacy and availability", paragraphs: ["The source materials state that the app's AI features use Google Gemini to process training information and media that users choose to share. Do not include addresses or personal details in questions, and review the current Privacy Policy before uploading.", "AI features may have usage allowances and may vary by plan, country and app release. Check the current in-app information for availability."] },
    ],
    faqs: [
      { question: "Is LUX a real person?", answer: "No. LUX is an AI training coach in the app." },
      { question: "Can LUX help with older or rescue dogs?", answer: "It can provide general everyday training ideas. For severe fear or aggression, consult your vet and a qualified behaviour professional." },
      { question: "What if LUX suggests something unsafe?", answer: "Do not follow it. Use your judgment and report the issue through the verified support channel." },
      { question: "Does LUX work everywhere?", answer: "App availability and AI features depend on release and region. Check the current app details." },
    ],
  },
  "/our-story/training-philosophy": {
    sections: [
      { heading: "Why reward-based training?", paragraphs: ["Reward-based training teaches a dog which behaviour earns something they enjoy. That might be food, a toy, play, praise or an opportunity to sniff. It focuses on showing a dog what to do rather than punishing mistakes.", "The American Veterinary Society of Animal Behavior recommends reward-based methods for dog training. Read the [AVSAB position statements](https://avsab.org/resources/position-statements/) and [RSPCA Australia's guide](https://kb.rspca.org.au/knowledge-base/what-is-reward-based-dog-training/)."] },
      { heading: "Seven principles for kind practice", paragraphs: ["Reward the behaviour you want to see again. Set your dog up to succeed by choosing an easy setting. Break a skill into small steps and keep sessions short.", "Notice what your dog may be communicating. Avoid force, fear and aversive tools. Treat every dog as an individual, and put health first by involving a veterinarian when behaviour changes suddenly or a dog may be unwell."] },
      { heading: "Small steps create useful habits", paragraphs: ["If your dog struggles, return to an easier step. That is useful information, not failure. As a skill becomes familiar, change one factor at a time, such as distance or distraction.", "When training involves aggression, severe anxiety or risk of injury, manage safety and ask your veterinarian for help. A qualified reward-based trainer or veterinary behaviour professional can offer individual support."] },
    ],
    faqs: [
      { question: "Will my dog only listen when I have treats?", answer: "Rewards can include play, praise or everyday opportunities. As a skill becomes familiar, vary what your dog earns while keeping practice clear." },
      { question: "Does reward-based training work for strong dogs?", answer: "Training should be adapted to the individual dog. Choose safe equipment and get qualified help if you need support." },
      { question: "Do I need to be the alpha?", answer: "No. Focus on clear communication, safe routines and rewarding the behaviours you want." },
      { question: "What if my dog does something dangerous?", answer: "Keep people and animals safe with distance, a lead or a barrier, then contact a veterinarian or qualified professional." },
    ],
  },
  "/about": {
    sections: [
      { heading: "Kind dog training that fits real life", paragraphs: ["The Puppy Pop Academy is the training side of The Puppy Pop, an Australian pet brand. It is intended for dog owners around the world who want a clear place to start, practical lessons and encouragement for everyday practice.", "Whether you have just brought home a puppy, adopted an adult dog or want calmer walks with a familiar companion, the Academy's message is to build habits one small step at a time."] },
      { heading: "What we believe", paragraphs: ["The Academy's supplied brand copy describes reward-based training, short achievable practice and plans shaped around a dog's age, routine and goals. It rejects punishment, shouting and aversive collars.", "Training is for the whole household. Use consistent cues, notice what your dog can do today and make the next exercise easy enough to practise safely."] },
      { heading: "An app, with clear limits", paragraphs: ["The product materials describe Personalised Training, LUX AI Coach, camera tools, progress tracking and an in-app Training Library. Availability must be confirmed in the current public release.", "An app cannot examine or diagnose a dog. For health concerns, sudden behaviour changes, aggression or severe anxiety, speak with your veterinarian. Product, company and privacy details on this draft page require owner and legal review before publication."] },
    ],
    faqs: [
      { question: "Who makes The Puppy Pop Academy?", answer: "Supplied materials identify The Puppy Pop and The Puppy Pop Pty Ltd in Australia. Confirm the current legal entity details before publication." },
      { question: "Is the Academy only for Australian dog owners?", answer: "The supplied copy describes an international audience. App and store availability still depend on the region." },
      { question: "What training methods does the Academy use?", answer: "The supplied brand direction is kind, reward-based training. See the Training Philosophy page." },
      { question: "Is LUX a vet?", answer: "No. LUX is an AI training feature and cannot examine or diagnose a dog." },
    ],
  },
  "/faqs": {
    sections: [{ heading: "Getting started", paragraphs: ["Choose the topic that matches what you need today. These answers are general guidance; use the current app and store screens for feature availability, account and subscription details."] }],
    faqs: [
      { question: "What is The Puppy Pop Academy?", answer: "A dog training app and public learning site with reward-based topics for puppies and adult dogs." },
      { question: "What should I teach my puppy first?", answer: "Start with a useful easy moment, such as turning toward their name in a quiet room, and reward the response." },
      { question: "Can I use it with an adult or rescue dog?", answer: "Yes. Begin with what your dog can comfortably do now and build from there." },
      { question: "How does the Academy personalise training?", answer: "The supplied product copy says age, experience and goals help shape recommended lessons. Check the app for the current behavior." },
      { question: "How long should a training session last?", answer: "Try a few minutes on one skill and pause while your dog is still interested." },
      { question: "Do I have to use treats?", answer: "No. Rewards can include food, play, a favourite toy, praise or another safe activity your dog enjoys." },
      { question: "What if my puppy has toilet accidents?", answer: "Look for patterns around naps, meals and play, offer a timely break and reward success calmly." },
      { question: "How can I introduce a crate?", answer: "Let your dog explore an open crate freely and build comfort gradually with rewards." },
      { question: "Why does recall work indoors but not outside?", answer: "Outdoor distractions change the difficulty. Practise closer in a secure space and reward returns." },
      { question: "Where should I start with lead pulling?", answer: "Notice where the lead first tightens and practise a few loose steps in an easier stretch." },
      { question: "How do I help my dog spend time alone?", answer: "Begin with a very short separation your dog can handle calmly. Seek professional advice if they panic." },
      { question: "How can I help my dog settle when visitors arrive?", answer: "Practise settling at a comfortable distance in a quiet moment, then add one familiar visitor gradually." },
      { question: "How can two people train consistently?", answer: "Agree on the cue and what earns the reward, then take turns using the same approach." },
      { question: "Should I repeat a lesson or move on?", answer: "Repeat while your dog needs practice. When it feels comfortable, change one element gradually." },
      { question: "What can I ask LUX AI Coach?", answer: "Describe one everyday training moment, what you tried and what your dog did." },
      { question: "Do I need to film every session?", answer: "No. Camera features are optional tools for supported exercises." },
      { question: "What is the difference between Train With Camera and Video Analysis?", answer: "One is described for camera-assisted practice; the other reviews supported footage afterwards. Confirm current app availability." },
      { question: "How should I position my phone for a training video?", answer: "Use a stable surface and frame your dog, your cue and the response you want to review." },
      { question: "How can I tell whether my dog is making progress?", answer: "Compare the same exercise in a similar setting and note one observable change." },
      { question: "When should I speak to a veterinarian?", answer: "For sudden behavior changes, pain, illness, severe anxiety or aggression, contact your vet." },
      { question: "What does Premium include?", answer: "Check the current in-app offer for included features, usage limits and plan terms." },
      { question: "How much does Premium cost?", answer: "The store purchase screen shows your local price and billing period before purchase." },
      { question: "Is there a free trial?", answer: "A trial is not guaranteed. The store shows whether you are eligible and the current offer." },
      { question: "What happens when a trial ends?", answer: "Review the renewal date and price shown by the store; cancel before its deadline if you do not want renewal." },
      { question: "How do I cancel a subscription?", answer: "Use the Apple or Google account that processed the purchase and confirm the resulting status." },
      { question: "Does an annual plan bill monthly?", answer: "Check the purchase screen. It states the amount due and billing frequency for the offer." },
      { question: "How do I request a refund?", answer: "Contact the store that processed the purchase and follow its refund procedure." },
      { question: "Why is a Premium feature still locked?", answer: "Check that the purchase is active and that your current plan includes the feature. Use verified support if it remains locked." },
      { question: "Is the app available in my country and on my phone?", answer: "The official store listing will show compatible devices and regional availability once verified." },
      { question: "What should I know before sharing a training video?", answer: "Review the Privacy Policy, frame only what is needed and check the background for private information." },
      { question: "How do I delete my account?", answer: "Follow the verified account and data deletion process. Cancel any paid plan separately through the store." },
      { question: "How do I report an app issue or ask about a lesson?", answer: "Use the verified Academy support channel. Include your device, screen and steps involved, but never send your password or payment card details." },
    ],
  },
  "/guides/dog-pulls-at-start-of-walk": {
    sections: [
      { heading: "Find the first place the lead goes tight", paragraphs: ["Before changing your whole route, notice what happens just before you feel the pull. It could be the apartment lift, the front step or a hedge where other dogs have been.", "Choose a landmark you can recognise tomorrow. Practise on the path before that point, while your dog can still walk with you comfortably."] },
      { heading: "Rehearse the first few steps", paragraphs: ["Choose a quiet moment and have a small reward ready. If the doorway is exciting, begin indoors with the door closed and take two steps together.", "Reward beside your leg while there is slack in the lead. If it tightens, pause where safe and give your dog a moment to turn or move back. If the surroundings are too difficult, make more space or choose an easier stretch."] },
      { heading: "Let the sniff be the reward", paragraphs: ["If your dog wants to investigate a tree, start far enough away that you can take a few loose-lead steps together. When it is safe, use a release cue and walk over to sniff.", "Progress might be reaching the gate with a loose lead today. When the first stretch feels familiar, choose the next landmark. For more, see [Lead Walking](/training/lead-walking) and [When to Reward Your Dog](/guides/when-to-reward-your-dog)."] },
    ],
  },
  "/guides/why-your-dog-ignores-recall-outside": {
    sections: [
      { heading: "Notice what happens after you call", paragraphs: ["A dog may keep their nose to the ground, glance at you and return to a scent, or run close and stop just out of reach. Each moment suggests a different way to make the next attempt easier.", "Stand closer, wait for a pause in sniffing and use a reward your dog enjoys. If they stop just out of reach, shorten the return and deliver the reward beside you."] },
      { heading: "Try a two-step outdoor recall", paragraphs: ["Choose a quiet, securely enclosed place. Begin a couple of steps apart. When your dog is between sniffs, say your usual cue once in a friendly voice; if the way is clear, take a step back.", "Welcome your dog and reward close to your side. If they do not come, calmly move closer and reset rather than repeating the cue louder. Keep your dog on lead near roads and hazards; use a long line only in a suitable safe area."] },
      { heading: "Give coming back more than one ending", paragraphs: ["If it is safe, reward the return and let your dog go back to exploring. Coming to you does not always need to end the walk.", "When your dog can repeat the return in one setting, change one factor: a little more distance or a mild distraction further away. If it becomes difficult, return to the last comfortable version. See [Recall Training](/training/recall)."] },
    ],
  },
  "/guides/when-to-reward-your-dog": {
    sections: [
      { heading: "Mark the action while it happens", paragraphs: ["Reward the action you want as it happens or immediately afterwards. For a sit, that is the moment your dog's bottom touches the floor. Have the treat within reach before giving the cue.", "A short marker word such as “yes” can identify the moment. Teach its meaning first in a quiet room: say “yes”, then give a small treat. Repeat a few times, and follow each marker with the promised reward."] },
      { heading: "Try the timing with a familiar sit", paragraphs: ["Get one treat ready and keep your hand still. Give the familiar cue once, watch your dog's hips and mark as they sit. Deliver the treat at a height that lets them remain seated.", "If your dog stands up after you mark, still give the reward. Next time, keep it closer. You can work on holding a sit after the action itself is familiar."] },
      { heading: "Three moments to notice", paragraphs: ["For a name response, mark when your dog turns toward you. For settling on a mat, reward when their elbows touch down. For loose-lead walking, reward a step beside you while the lead still has a curve.", "If your dog seems to respond only when food is visible, try still, empty hands for a familiar cue and reach for the nearby reward after the response. If that is too difficult, return to an easier signal and build gradually."] },
    ],
    faqs: [
      { question: "What is a marker word?", answer: "A marker such as “yes” identifies the moment your dog did something that earns a reward." },
      { question: "What if my dog stands up before I deliver the treat?", answer: "Mark the correct moment and still reward. Next time, have the treat closer and deliver it lower." },
      { question: "Do I need food every time?", answer: "Use a reward your dog values. Food is one option; play, praise and safe everyday activities may also be rewarding." },
    ],
  },
};
