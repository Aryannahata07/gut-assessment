export const surveyData = [
  {
    id: "s1",
    title: "YOUR PRIMARY CONCERN",
    description: "What bothers you the MOST currently? (Select up to 2)",
    type: "multi-select",
    maxSelections: 2,
    options: [
      { id: "s1_1", label: "Bloating / gas", weight: { dysbiosis: 1, sluggish: 0, inflammation: 0 } },
      { id: "s1_2", label: "Constipation", weight: { sluggish: 2, dysbiosis: 0, inflammation: 0 } },
      { id: "s1_3", label: "Acidity / reflux", weight: { inflammation: 1, dysbiosis: 1, sluggish: 0 } },
      { id: "s1_4", label: "Weight stuck", weight: { inflammation: 1, sluggish: 1, dysbiosis: 0 } },
      { id: "s1_5", label: "Skin issues", weight: { inflammation: 2, dysbiosis: 1, sluggish: 0 } },
      { id: "s1_6", label: "Low energy / fatigue", weight: { inflammation: 1, sluggish: 1, dysbiosis: 1 } },
      { id: "s1_7", label: "Hormonal imbalance", weight: { inflammation: 1, sluggish: 1, dysbiosis: 0 } },
      { id: "s1_8", label: "Frequent illness", weight: { dysbiosis: 2, inflammation: 1, sluggish: 0 } }
    ]
  },
  {
    id: "s2_1",
    title: "GUT FUNCTION",
    description: "After eating, how do you feel?",
    type: "single-select",
    options: [
      { id: "s2_1_1", label: "Light & energetic", weight: { mild: 1 } },
      { id: "s2_1_2", label: "Slight heaviness", weight: { sluggish: 1 } },
      { id: "s2_1_3", label: "Very heavy / sleepy", weight: { sluggish: 2, inflammation: 1 } },
      { id: "s2_1_4", label: "Bloated immediately", weight: { dysbiosis: 2, inflammation: 1 } }
    ]
  },
  {
    id: "s2_2",
    title: "GUT FUNCTION",
    description: "How quickly does bloating start?",
    type: "single-select",
    options: [
      { id: "s2_2_1", label: "No bloating", weight: { mild: 1 } },
      { id: "s2_2_2", label: "After heavy meals", weight: { sluggish: 1 } },
      { id: "s2_2_3", label: "Within 30 mins", weight: { dysbiosis: 2 } },
      { id: "s2_2_4", label: "Even with small meals", weight: { dysbiosis: 3, inflammation: 1 } }
    ]
  },
  {
    id: "s3_1",
    title: "BOWEL INTELLIGENCE",
    description: "Frequency of bowel movements:",
    type: "single-select",
    options: [
      { id: "s3_1_1", label: "1–2 times daily (ideal)", weight: { mild: 1 } },
      { id: "s3_1_2", label: "Once daily but incomplete", weight: { sluggish: 1 } },
      { id: "s3_1_3", label: "Alternate days", weight: { sluggish: 2 } },
      { id: "s3_1_4", label: "3+ days gap", weight: { sluggish: 3, inflammation: 1 } }
    ]
  },
  {
    id: "s3_2",
    title: "BOWEL INTELLIGENCE",
    description: "Do you feel relieved after passing stool?",
    type: "single-select",
    options: [
      { id: "s3_2_1", label: "Yes completely", weight: { mild: 1 } },
      { id: "s3_2_2", label: "Partially", weight: { sluggish: 1 } },
      { id: "s3_2_3", label: "Not at all", weight: { sluggish: 2, dysbiosis: 1 } }
    ]
  },
  {
    id: "s3_3",
    title: "BOWEL INTELLIGENCE",
    description: "Stool type:",
    type: "single-select",
    options: [
      { id: "s3_3_1", label: "Hard pellets", weight: { sluggish: 2 } },
      { id: "s3_3_2", label: "Smooth & soft", weight: { mild: 1 } },
      { id: "s3_3_3", label: "Loose / mushy", weight: { dysbiosis: 2, inflammation: 1 } },
      { id: "s3_3_4", label: "Alternating", weight: { dysbiosis: 2, sluggish: 1 } }
    ]
  },
  {
    id: "s4",
    title: "MICROBIOME IMBALANCE SIGNALS",
    description: "Tick what applies to you:",
    type: "multi-select",
    options: [
      { id: "s4_1", label: "Bad breath despite hygiene", weight: { dysbiosis: 2 } },
      { id: "s4_2", label: "White coating on tongue", weight: { dysbiosis: 2 } },
      { id: "s4_3", label: "Sugar cravings", weight: { dysbiosis: 1, inflammation: 1 } },
      { id: "s4_4", label: "Frequent gas (non-smelly)", weight: { dysbiosis: 1, sluggish: 1 } },
      { id: "s4_5", label: "Foul-smelling gas", weight: { dysbiosis: 3 } },
      { id: "s4_6", label: "History of antibiotics", weight: { dysbiosis: 2 } }
    ]
  },
  {
    id: "s5",
    title: "SYSTEMIC INFLAMMATION",
    description: "Rate these symptoms (Select if Sometimes or Often):",
    type: "multi-select",
    options: [
      { id: "s5_1", label: "Joint pain or stiffness", weight: { inflammation: 2 } },
      { id: "s5_2", label: "Skin flare-ups (acne, rashes, urticaria)", weight: { inflammation: 3 } },
      { id: "s5_3", label: "Brain fog / poor focus", weight: { inflammation: 2, dysbiosis: 1 } },
      { id: "s5_4", label: "Fatigue even after sleep", weight: { inflammation: 2, sluggish: 1 } },
      { id: "s5_5", label: "Puffiness / face swelling", weight: { inflammation: 2, sluggish: 1 } },
      { id: "s5_6", label: "Headaches", weight: { inflammation: 1, sluggish: 1 } }
    ]
  },
  {
    id: "s6",
    title: "FOOD RESPONSE TRACKER",
    description: "Do you feel worse after eating any of these? (Select all that apply)",
    type: "multi-select",
    options: [
      { id: "s6_1", label: "Milk / dairy", weight: { inflammation: 1, dysbiosis: 1 } },
      { id: "s6_2", label: "Wheat / gluten", weight: { inflammation: 2, dysbiosis: 1 } },
      { id: "s6_3", label: "Coffee", weight: { inflammation: 1 } },
      { id: "s6_4", label: "Fried food", weight: { sluggish: 2, inflammation: 1 } },
      { id: "s6_5", label: "Sugar", weight: { dysbiosis: 2, inflammation: 1 } }
    ]
  },
  {
    id: "s7",
    title: "METABOLIC & HORMONAL SIGNALS",
    description: "Tick what applies to you:",
    type: "multi-select",
    options: [
      { id: "s7_1", label: "Weight gain despite eating normal", weight: { sluggish: 2, inflammation: 1 } },
      { id: "s7_2", label: "Cravings (especially sugar at night)", weight: { dysbiosis: 2, inflammation: 1 } },
      { id: "s7_3", label: "Hair fall / dull skin", weight: { inflammation: 2 } },
      { id: "s7_4", label: "Irregular periods (if applicable)", weight: { inflammation: 2 } },
      { id: "s7_5", label: "Thyroid / PCOS / insulin resistance", weight: { inflammation: 3 } }
    ]
  },
  {
    id: "s8_1",
    title: "LIFESTYLE ROOT CAUSES",
    description: "How would you rate your sleep?",
    type: "single-select",
    options: [
      { id: "s8_1_1", label: "Deep & refreshing", weight: { mild: 1 } },
      { id: "s8_1_2", label: "Light / disturbed", weight: { inflammation: 1, dysbiosis: 1 } },
      { id: "s8_1_3", label: "Poor / insomnia", weight: { inflammation: 2, dysbiosis: 1 } }
    ]
  },
  {
    id: "s8_2",
    title: "LIFESTYLE ROOT CAUSES",
    description: "Current stress levels:",
    type: "single-select",
    options: [
      { id: "s8_2_1", label: "Low", weight: { mild: 1 } },
      { id: "s8_2_2", label: "Moderate", weight: { inflammation: 1 } },
      { id: "s8_2_3", label: "High", weight: { inflammation: 2, dysbiosis: 1 } }
    ]
  },
  {
    id: "s9",
    title: "DAILY HABITS CHECK",
    description: "Select all that apply:",
    type: "multi-select",
    options: [
      { id: "s9_1", label: "Water intake < 1.5L", weight: { sluggish: 2 } },
      { id: "s9_2", label: "Eat fast / distracted", weight: { sluggish: 1, dysbiosis: 1 } },
      { id: "s9_3", label: "Late dinners (after 9 pm)", weight: { sluggish: 1, inflammation: 1 } },
      { id: "s9_4", label: "Skip meals", weight: { inflammation: 1 } },
      { id: "s9_5", label: "Low fruit & veggie intake", weight: { sluggish: 2, dysbiosis: 1 } }
    ]
  },
  {
    id: "s10",
    title: "RED FLAG SCREENING",
    description: "IMPORTANT: Do you experience any of the following? (Select all that apply)",
    type: "multi-select",
    options: [
      { id: "s10_1", label: "Blood in stool", weight: { redFlag: 1 } },
      { id: "s10_2", label: "Severe acidity daily", weight: { redFlag: 1 } },
      { id: "s10_3", label: "Unexplained weight loss", weight: { redFlag: 1 } },
      { id: "s10_4", label: "Persistent diarrhea", weight: { redFlag: 1 } }
    ]
  }
];

export const getResultType = (answers) => {
  let scores = { mild: 0, sluggish: 0, dysbiosis: 0, inflammation: 0, redFlag: 0 };
  
  for (const [qId, ans] of Object.entries(answers)) {
    const question = surveyData.find(q => q.id === qId);
    if (!question) continue;
    
    if (question.type === 'single-select') {
      const option = question.options.find(o => o.id === ans);
      if (option && option.weight) {
        for (const [key, val] of Object.entries(option.weight)) {
          scores[key] += val;
        }
      }
    } else if (question.type === 'multi-select') {
      const selectedOptions = Array.isArray(ans) ? ans : [];
      selectedOptions.forEach(optId => {
        const option = question.options.find(o => o.id === optId);
        if (option && option.weight) {
          for (const [key, val] of Object.entries(option.weight)) {
            scores[key] += val;
          }
        }
      });
    }
  }

  if (scores.redFlag > 0) {
    return {
      type: "Type 5: Leaky Gut Risk (Consult Doctor)",
      label: "⚠️ Type 5: Leaky Gut Risk",
      symptoms: "Multiple symptoms + high inflammation",
      action: "Full gut healing protocol & Immediate Doctor Consultation required.",
      description: "Based on your responses, we highly advise consulting a doctor due to several red flag symptoms indicated. A full diagnostic and medical insight is recommended.",
      doctorAction: true
    };
  }

  const { mild, sluggish, dysbiosis, inflammation } = scores;
  const maxScore = Math.max(sluggish, dysbiosis, inflammation);

  if (maxScore === 0 || mild > (sluggish + dysbiosis + inflammation) || (sluggish < 3 && dysbiosis < 3 && inflammation < 3)) {
    return {
      type: "Type 1: Mild Gut Imbalance",
      label: "🌿 Type 1: Mild Gut Imbalance",
      symptoms: "Occasional bloating, Good recovery",
      action: "Needs simple correction.",
      description: "You have minor symptoms indicating a mild gut imbalance. Small dietary shifts and lifestyle corrections are generally enough.",
      doctorAction: false
    };
  }

  if (maxScore === inflammation) {
    if (inflammation > 8) {
        return {
          type: "Type 5: Leaky Gut Risk",
          label: "⚠️ Type 5: Leaky Gut Risk",
          symptoms: "Multiple symptoms + high inflammation",
          action: "Full gut healing protocol.",
          description: "High levels of systemic inflammation combined with various symptoms strongly suggests severe damage to gut lining.",
          doctorAction: true
        };
    }
    return {
      type: "Type 2: Inflammatory Gut",
      label: "🔥 Type 2: Inflammatory Gut",
      symptoms: "Skin + fatigue + bloating",
      action: "Anti-inflammatory protocol needed.",
      description: "Your responses show signs of systemic inflammation originating from the gut. A protocol focusing on reducing dietary triggers is highly beneficial.",
      doctorAction: false
    };
  }

  if (maxScore === dysbiosis) {
    return {
      type: "Type 3: Gut Dysbiosis",
      label: "🦠 Type 3: Gut Dysbiosis",
      symptoms: "Gas + bad breath + cravings",
      action: "Microbiome repair.",
      description: "You likely have an imbalance of good to bad bacteria. Focusing on a diverse microbiome repair protocol will soothe your symptoms.",
      doctorAction: false
    };
  }

  if (maxScore === sluggish) {
    return {
      type: "Type 4: Sluggish Gut",
      label: "🚫 Type 4: Sluggish Gut",
      symptoms: "Constipation + heaviness",
      action: "Motility + fiber + liver support.",
      description: "Your digestive engine is slow. Improving motility, hydration, fiber absorption, and liver function should be your primary goal.",
      doctorAction: false
    };
  }
};
