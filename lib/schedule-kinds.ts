export const SCHEDULE_KINDS = ["mahj-101", "mahj-102", "mahj-103", "open-play", "more"] as const;

export type ScheduleKind = (typeof SCHEDULE_KINDS)[number];

// A link can arrive with a choice already made. This runs as the page is read, from inside the
// list, so the sessions below it are filtered before they are ever shown. It applies a choice only
// when the filter offers a button for it, the same rule the filter itself follows.
export const APPLY_CHOICE_ON_ARRIVAL = `(function(){try{var v=new URLSearchParams(location.search).get("show");if(${JSON.stringify(
  SCHEDULE_KINDS,
)}.indexOf(v)<0)return;var on=document.querySelector('.sched-filter-btn[data-filter="'+v+'"]');if(!on)return;document.currentScript.parentElement.setAttribute("data-show",v);var all=document.querySelector('.sched-filter-btn[data-filter="all"]');if(all)all.setAttribute("aria-pressed","false");on.setAttribute("aria-pressed","true")}catch(e){}})()`;
