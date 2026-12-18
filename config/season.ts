// Christmas theme: on from Dec 1 to the end of Dec 25, in the visitor's own
// time zone. The pages are static, so the date is checked in the browser
// (not at build time) and the theme turns itself off without a redeploy.
//
// Preview any day with ?season=christmas, or hide it with ?season=off.
export const CHRISTMAS = { month: 12, firstDay: 1, lastDay: 25 };

// Runs in <head> before paint so the page never flashes the plain theme.
export const seasonScript = `(function(){try{
var q=new URLSearchParams(location.search).get("season");
var d=new Date(),m=d.getMonth()+1,day=d.getDate();
var on=q?q==="christmas":m===${CHRISTMAS.month}&&day>=${CHRISTMAS.firstDay}&&day<=${CHRISTMAS.lastDay};
if(on)document.documentElement.setAttribute("data-season","christmas");
}catch(e){}})();`;
