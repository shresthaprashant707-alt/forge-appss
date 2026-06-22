// ============ TEMPLATES ============
// Each template is a full week + its own targets.
// "prashant" is the original hand-built week — used as the default for the
// person who already has data saved (no setup screen shown to them).
// Everyone else picks a template on first launch.

const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

const TAG_NAMES = {
  run:"Run", gym:"Gym", jobs:"Job search", network:"Networking",
  build:"AI build", lang:"Language", az900:"Study", ig:"Content",
  life:"Life", side:"Side project", deep:"Deep work", read:"Reading",
  meditate:"Meditate", sleep:"Sleep"
};

const TEMPLATES = {

  prashant: {
    name: "The original — job search + fitness + skills",
    blurb: "Job applications, networking, gym + runs, AI builds, Spanish, AZ-900, Instagram.",
    schedule: {
      Mon: [
        {t:"7:00", l:"Wake, water, plan the day", tag:"life"},
        {t:"7:30", l:"Run — 5km easy pace", tag:"run"},
        {t:"8:15", l:"Shower, breakfast, news", tag:"life"},
        {t:"9:00", l:"Job apps — 3 applications", tag:"jobs"},
        {t:"11:00", l:"Networking — 5 outreach messages", tag:"network"},
        {t:"12:00", l:"Lunch break", tag:"life"},
        {t:"13:00", l:"AZ-900 / coding practice", tag:"az900"},
        {t:"17:00", l:"Gym — push day", tag:"gym"},
        {t:"19:00", l:"Spanish — 20 min lesson", tag:"lang"},
        {t:"20:00", l:"Instagram — plan + 1 post", tag:"ig"},
        {t:"22:30", l:"Wind down, log the day", tag:"life"}
      ],
      Tue: [
        {t:"7:00", l:"Wake, water, plan the day", tag:"life"},
        {t:"7:30", l:"Run — 5km tempo", tag:"run"},
        {t:"8:15", l:"Shower, breakfast", tag:"life"},
        {t:"9:00", l:"Job apps — 3 applications", tag:"jobs"},
        {t:"11:00", l:"Networking — 5 outreach messages", tag:"network"},
        {t:"12:00", l:"Lunch break", tag:"life"},
        {t:"13:00", l:"AI app build — 2hr focused build", tag:"build"},
        {t:"17:00", l:"Gym — pull day", tag:"gym"},
        {t:"20:00", l:"Instagram — 1 post + engage 15 min", tag:"ig"},
        {t:"22:30", l:"Wind down, log the day", tag:"life"}
      ],
      Wed: [
        {t:"7:00", l:"Wake, water, plan the day", tag:"life"},
        {t:"7:30", l:"Run — 5km easy pace", tag:"run"},
        {t:"8:15", l:"Shower, breakfast", tag:"life"},
        {t:"9:00", l:"Job apps — 3 applications", tag:"jobs"},
        {t:"11:00", l:"Networking — 5 outreach messages", tag:"network"},
        {t:"12:00", l:"Lunch break", tag:"life"},
        {t:"13:00", l:"AZ-900 / coding practice", tag:"az900"},
        {t:"17:00", l:"Gym — legs day", tag:"gym"},
        {t:"19:00", l:"Spanish — 20 min lesson", tag:"lang"},
        {t:"20:00", l:"Instagram — 1 post + engage 15 min", tag:"ig"},
        {t:"22:30", l:"Wind down, log the day", tag:"life"}
      ],
      Thu: [
        {t:"7:00", l:"Wake, water, plan the day", tag:"life"},
        {t:"7:30", l:"Run — 5km tempo", tag:"run"},
        {t:"8:15", l:"Shower, breakfast", tag:"life"},
        {t:"9:00", l:"Job apps — 3 applications", tag:"jobs"},
        {t:"11:00", l:"Networking — 5 outreach messages", tag:"network"},
        {t:"12:00", l:"Lunch break", tag:"life"},
        {t:"13:00", l:"AI app build — 2hr focused build", tag:"build"},
        {t:"17:00", l:"Gym — push day", tag:"gym"},
        {t:"20:00", l:"Instagram — 1 post + engage 15 min", tag:"ig"},
        {t:"22:30", l:"Wind down, log the day", tag:"life"}
      ],
      Fri: [
        {t:"7:00", l:"Wake, water, plan the day", tag:"life"},
        {t:"7:30", l:"Run — 5km easy pace", tag:"run"},
        {t:"8:15", l:"Shower, breakfast", tag:"life"},
        {t:"9:00", l:"Job apps — 3 applications", tag:"jobs"},
        {t:"11:00", l:"Networking — follow-ups", tag:"network"},
        {t:"12:00", l:"Lunch break", tag:"life"},
        {t:"13:00", l:"AZ-900 / coding practice", tag:"az900"},
        {t:"17:00", l:"Gym — pull day", tag:"gym"},
        {t:"19:00", l:"Spanish — 20 min lesson", tag:"lang"},
        {t:"20:00", l:"Instagram — 1 post + engage 15 min", tag:"ig"},
        {t:"22:30", l:"Wind down, log the day", tag:"life"}
      ],
      Sat: [
        {t:"7:30", l:"Wake, water", tag:"life"},
        {t:"8:00", l:"Long run — 8–10km", tag:"run"},
        {t:"9:00", l:"Breakfast, recovery", tag:"life"},
        {t:"10:00", l:"AI app build — 2hr focused build", tag:"build"},
        {t:"12:00", l:"Lunch", tag:"life"},
        {t:"13:00", l:"Gym — full body / mobility", tag:"gym"},
        {t:"14:00", l:"Instagram — batch content for week", tag:"ig"},
        {t:"15:00", l:"Open — social life, rest, errands", tag:"life"}
      ],
      Sun: [
        {t:"8:00", l:"Wake, water", tag:"life"},
        {t:"8:30", l:"Easy recovery run — 3km", tag:"run"},
        {t:"9:15", l:"Breakfast", tag:"life"},
        {t:"10:00", l:"Spanish — 20 min lesson", tag:"lang"},
        {t:"10:30", l:"Weekly review — tally the numbers", tag:"life"},
        {t:"11:00", l:"Open — rest day, family, recharge", tag:"life"}
      ]
    },
    targets: [
      {key:"jobs",    label:"Job applications", target:15, unit:""},
      {key:"network", label:"Network messages", target:25, unit:""},
      {key:"run",     label:"Runs completed",   target:6,  unit:""},
      {key:"gym",     label:"Gym sessions",     target:6,  unit:""},
      {key:"build",   label:"AI build hours",   target:6,  unit:"h"},
      {key:"lang",    label:"Spanish sessions", target:4,  unit:""},
      {key:"ig",      label:"Instagram posts",  target:6,  unit:""},
      {key:"az900",   label:"AZ-900 study hrs", target:4,  unit:"h"}
    ]
  },

  jobsearch: {
    name: "Job search",
    blurb: "Applications, networking, interview prep, skill-building between roles.",
    schedule: {
      Mon: [
        {t:"8:00", l:"Plan the day, check job boards", tag:"life"},
        {t:"9:00", l:"Job apps — 3 applications", tag:"jobs"},
        {t:"11:00", l:"Networking — 5 outreach messages", tag:"network"},
        {t:"13:00", l:"Skill building — 1hr course/practice", tag:"az900"},
        {t:"15:00", l:"Follow up on past applications", tag:"jobs"},
        {t:"17:00", l:"Exercise / walk", tag:"run"}
      ],
      Tue: [
        {t:"8:00", l:"Plan the day", tag:"life"},
        {t:"9:00", l:"Job apps — 3 applications", tag:"jobs"},
        {t:"11:00", l:"Networking — 5 outreach messages", tag:"network"},
        {t:"13:00", l:"Mock interview practice", tag:"jobs"},
        {t:"15:00", l:"Skill building — 1hr course/practice", tag:"az900"},
        {t:"17:00", l:"Exercise / walk", tag:"run"}
      ],
      Wed: [
        {t:"8:00", l:"Plan the day", tag:"life"},
        {t:"9:00", l:"Job apps — 3 applications", tag:"jobs"},
        {t:"11:00", l:"Networking — 5 outreach messages", tag:"network"},
        {t:"13:00", l:"Skill building — 1hr course/practice", tag:"az900"},
        {t:"15:00", l:"Update resume / portfolio", tag:"jobs"},
        {t:"17:00", l:"Exercise / walk", tag:"run"}
      ],
      Thu: [
        {t:"8:00", l:"Plan the day", tag:"life"},
        {t:"9:00", l:"Job apps — 3 applications", tag:"jobs"},
        {t:"11:00", l:"Networking — 5 outreach messages", tag:"network"},
        {t:"13:00", l:"Mock interview practice", tag:"jobs"},
        {t:"15:00", l:"Skill building — 1hr course/practice", tag:"az900"},
        {t:"17:00", l:"Exercise / walk", tag:"run"}
      ],
      Fri: [
        {t:"8:00", l:"Plan the day", tag:"life"},
        {t:"9:00", l:"Job apps — 3 applications", tag:"jobs"},
        {t:"11:00", l:"Networking — follow-ups", tag:"network"},
        {t:"13:00", l:"Review the week's responses", tag:"jobs"},
        {t:"17:00", l:"Exercise / walk", tag:"run"}
      ],
      Sat: [
        {t:"9:00", l:"Light job board scan, save leads", tag:"jobs"},
        {t:"11:00", l:"Long exercise session", tag:"run"},
        {t:"14:00", l:"Personal project / portfolio piece", tag:"side"}
      ],
      Sun: [
        {t:"10:00", l:"Weekly review — tally the numbers", tag:"life"},
        {t:"11:00", l:"Rest day, recharge", tag:"life"}
      ]
    },
    targets: [
      {key:"jobs",    label:"Job applications", target:15, unit:""},
      {key:"network", label:"Network messages", target:23, unit:""},
      {key:"run",     label:"Exercise sessions", target:6,  unit:""},
      {key:"az900",   label:"Skill-building hrs", target:4, unit:"h"}
    ]
  },

  fitness: {
    name: "Fitness focus",
    blurb: "Training split, runs, nutrition consistency, recovery.",
    schedule: {
      Mon: [
        {t:"6:30", l:"Wake, water", tag:"life"},
        {t:"7:00", l:"Run — 5km easy pace", tag:"run"},
        {t:"17:00", l:"Gym — push day", tag:"gym"},
        {t:"21:00", l:"Log meals / macros", tag:"life"}
      ],
      Tue: [
        {t:"6:30", l:"Wake, water", tag:"life"},
        {t:"7:00", l:"Run — intervals", tag:"run"},
        {t:"17:00", l:"Gym — pull day", tag:"gym"},
        {t:"21:00", l:"Log meals / macros", tag:"life"}
      ],
      Wed: [
        {t:"6:30", l:"Wake, water", tag:"life"},
        {t:"7:00", l:"Active recovery walk", tag:"run"},
        {t:"17:00", l:"Gym — legs day", tag:"gym"},
        {t:"21:00", l:"Log meals / macros", tag:"life"}
      ],
      Thu: [
        {t:"6:30", l:"Wake, water", tag:"life"},
        {t:"7:00", l:"Run — tempo", tag:"run"},
        {t:"17:00", l:"Gym — push day", tag:"gym"},
        {t:"21:00", l:"Log meals / macros", tag:"life"}
      ],
      Fri: [
        {t:"6:30", l:"Wake, water", tag:"life"},
        {t:"7:00", l:"Run — easy pace", tag:"run"},
        {t:"17:00", l:"Gym — pull day", tag:"gym"},
        {t:"21:00", l:"Log meals / macros", tag:"life"}
      ],
      Sat: [
        {t:"8:00", l:"Long run — 8–10km", tag:"run"},
        {t:"13:00", l:"Gym — full body / mobility", tag:"gym"},
        {t:"21:00", l:"Log meals / macros", tag:"life"}
      ],
      Sun: [
        {t:"9:00", l:"Easy recovery run — 3km", tag:"run"},
        {t:"10:30", l:"Weekly review — tally the numbers", tag:"life"},
        {t:"11:00", l:"Rest, stretch, recharge", tag:"life"}
      ]
    },
    targets: [
      {key:"run", label:"Runs completed", target:6, unit:""},
      {key:"gym", label:"Gym sessions", target:6, unit:""},
      {key:"life", label:"Meals logged", target:7, unit:""}
    ]
  },

  study: {
    name: "Study / certification",
    blurb: "Exam prep, deep work blocks, spaced repetition, steady progress tracking.",
    schedule: {
      Mon: [
        {t:"8:00", l:"Plan study session", tag:"life"},
        {t:"9:00", l:"Deep work — 2hr study block", tag:"deep"},
        {t:"14:00", l:"Practice questions / flashcards", tag:"az900"},
        {t:"17:00", l:"Exercise / walk", tag:"run"}
      ],
      Tue: [
        {t:"8:00", l:"Plan study session", tag:"life"},
        {t:"9:00", l:"Deep work — 2hr study block", tag:"deep"},
        {t:"14:00", l:"Practice questions / flashcards", tag:"az900"},
        {t:"17:00", l:"Exercise / walk", tag:"run"}
      ],
      Wed: [
        {t:"8:00", l:"Plan study session", tag:"life"},
        {t:"9:00", l:"Deep work — 2hr study block", tag:"deep"},
        {t:"14:00", l:"Review weak topics", tag:"az900"},
        {t:"17:00", l:"Exercise / walk", tag:"run"}
      ],
      Thu: [
        {t:"8:00", l:"Plan study session", tag:"life"},
        {t:"9:00", l:"Deep work — 2hr study block", tag:"deep"},
        {t:"14:00", l:"Practice questions / flashcards", tag:"az900"},
        {t:"17:00", l:"Exercise / walk", tag:"run"}
      ],
      Fri: [
        {t:"8:00", l:"Plan study session", tag:"life"},
        {t:"9:00", l:"Deep work — 2hr study block", tag:"deep"},
        {t:"14:00", l:"Mock exam / timed test", tag:"az900"},
        {t:"17:00", l:"Exercise / walk", tag:"run"}
      ],
      Sat: [
        {t:"10:00", l:"Review the week's weak spots", tag:"az900"},
        {t:"13:00", l:"Exercise / long walk", tag:"run"}
      ],
      Sun: [
        {t:"10:00", l:"Weekly review — tally the numbers", tag:"life"},
        {t:"11:00", l:"Rest, recharge", tag:"life"}
      ]
    },
    targets: [
      {key:"deep",  label:"Deep work hours", target:10, unit:"h"},
      {key:"az900", label:"Practice sessions", target:6, unit:""},
      {key:"run",   label:"Exercise sessions", target:5, unit:""}
    ]
  },

  blank: {
    name: "Start from scratch",
    blurb: "An empty week — add your own blocks for each day.",
    schedule: { Mon:[], Tue:[], Wed:[], Thu:[], Fri:[], Sat:[], Sun:[] },
    targets: []
  }
};
