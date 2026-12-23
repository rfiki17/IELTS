// Satu-satunya tempat baca dan tulis data. Sinkron Supabase (fase 3) masuk di sini.
let st={};try{st=JSON.parse(localStorage.getItem("ielts27")||"{}")}catch(e){}st.c=st.c||{};st.s=st.s||{};
const sv=()=>{try{localStorage.setItem("ielts27",JSON.stringify(st))}catch(e){}};
