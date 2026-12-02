/* Lapisan penyimpanan data (database lokal di browser: localStorage) */
const blank=()=>({tr:{},cash:[],acc:{'Starting Balance':'0',Currency:PF=='cent'?'USC':'USD'}});function load(){try{const j=JSON.parse(localStorage.getItem(PF=='live'?'tj2':'tj2_'+PF));if(j&&j.tr)return j}catch(e){}return blank()}
function save(){try{localStorage.setItem(PF=='live'?'tj2':'tj2_'+PF,JSON.stringify(S))}catch(e){}}
