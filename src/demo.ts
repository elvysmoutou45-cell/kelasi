export type Role = 'parent' | 'enseignant' | 'ecole' | 'admin'
export const roleNames = {parent:'Parent', enseignant:'Enseignant', ecole:'École / Directeur', admin:'Administrateur'}
export const year = new Date().getMonth() < 8 ? new Date().getFullYear()-1 : new Date().getFullYear()
export const schoolYear = `${year}–${year+1}`
export function relative(days = 0) { const date = new Date(); date.setDate(date.getDate()+days); return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}` }
export const today = () => relative()
export const pretty = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString('fr-CG', {day:'numeric', month:'long', year:'numeric'})
export const money = (n: number) => `${n.toLocaleString('fr-FR')} FCFA`
export const score = (n: number | null) => n === null ? '—' : n.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})
export function uid() { return globalThis.crypto.randomUUID() }
export function code() { return Array.from(globalThis.crypto.getRandomValues(new Uint8Array(6)), n => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n%32]).join('') }
export const phonePattern = '0[56][0-9]{7}'
export type Student = {id:string; first:string; last:string; classId:string; dob:string; guardian:string; phone:string; code:string; used?:boolean}
export type Grade = {id:string; student:string; subject:string; term:number; value:number; weight:number; title:string; date:string}
export type Attendance = {id:string; student:string; term:number; type:string; reason:string; justified:boolean; date:string}
export type Note = {student:string; term:number; text:string}
export type Subject = {id:string; name:string; weight:number}
export type SchoolClass = {id:string; name:string}
export type Teacher = {id:string; name:string; phone:string; classes:string[]; subjects:string[]}
export type Announcement = {id:string; title:string; body:string; audience:string; date:string}
export type School = {id:string; name:string; city:string; director:string; phone:string; address:string; accent:string; logo:string; plan:string; start:string; end:string; status:string}
export type Payment = {id:string; school:string; plan:string; months:number; amount:number; ref:string; date:string; status:string}
export type Recovery = {id:string; code:string; end:string; uses:number; revoked:boolean}
export type Audit = {id:string; date:string; action:string; target:string; detail:string}
export const plans = [
  {name:'Découverte', price:0, limits:[2,60,3], features:['2 classes · 60 élèves · 3 enseignants','Notes et absences','Consultation parent','Fonctions scolaires essentielles']},
  {name:'Essentiel', price:3000, limits:[5,150,5], features:['5 classes · 150 élèves · 5 enseignants','Notes et absences','Bulletins PDF et annonces','Consultation parent']},
  {name:'Standard', price:7000, limits:[15,600,Infinity], features:['15 classes · 600 élèves','Plusieurs enseignants','Bulletins PDF et historique complet','Statistiques et export']},
  {name:'Pro', price:12000, limits:[Infinity,Infinity,Infinity], features:['Classes, élèves et enseignants illimités','Historique complet','Export avancé et statistiques détaillées','Support prioritaire']},
  {name:'Réseau', price:25000, limits:[Infinity,Infinity,Infinity], features:['Jusqu’à 5 établissements','Tableau de bord commun','Gestion centralisée','Statistiques par école et vue globale']},
]
export const initialClasses: SchoolClass[] = [{id:'6a',name:'6e A'},{id:'5b',name:'5e B'},{id:'4a',name:'4e A'}]
export const initialSubjects: Subject[] = [{id:'math',name:'Mathématiques',weight:4},{id:'fr',name:'Français',weight:4},{id:'geo',name:'Histoire-Géographie',weight:2},{id:'svt',name:'Sciences',weight:2}]
export const seedSchool: School = {id:'makala',name:'Collège Les Flamboyants',city:'Brazzaville',director:'Solange Mavoungou',phone:'060000000',address:'Quartier Bacongo',accent:'#2f6b4f',logo:'',plan:'Standard',start:relative(-18),end:relative(12),status:'Actif'}
export const seedSchools: School[] = [seedSchool,{...seedSchool,id:'loango',name:'École Les Palmiers',city:'Pointe-Noire',director:'André Mbemba',phone:'050000000',plan:'Essentiel',end:relative(5)},{...seedSchool,id:'dj',name:'Institut La Passerelle',city:'Dolisie',director:'Lucie Bemba',phone:'060000001',plan:'Découverte',end:relative(-2),status:'Suspendu'}]
export const initialStudents: Student[] = [
  {id:'amina',first:'Amina',last:'Moukoko',classId:'6a',dob:`${year-11}-03-09`,guardian:'Clarisse Moukoko',phone:'060000010',code:'AMINA6',used:true},
  {id:'noe',first:'Noé',last:'Moukoko',classId:'5b',dob:`${year-12}-07-12`,guardian:'Clarisse Moukoko',phone:'060000010',code:'NOEMK5',used:true},
  {id:'ilan',first:'Ilan',last:'Bantsimba',classId:'6a',dob:`${year-11}-04-02`,guardian:'Julie Bantsimba',phone:'060000011',code:'ILAN26'},
  {id:'nina',first:'Nina',last:'Mbou',classId:'5b',dob:`${year-12}-02-14`,guardian:'Alice Mbou',phone:'060000012',code:'NINAB5'},
  {id:'lyna',first:'Lyna',last:'Makosso',classId:'4a',dob:`${year-13}-01-24`,guardian:'Jean Makosso',phone:'060000013',code:'LYNA4A'}
]
export const initialTeachers: Teacher[] = [{id:'sam',name:'Samuel Nsona',phone:'060000020',classes:['6a','5b'],subjects:['math','fr']}]
export const initialGrades: Grade[] = initialStudents.flatMap((s,i) => [1,2].flatMap(term => initialSubjects.flatMap((sub,j) => [0,1].map(k => ({id:`${s.id}-${term}-${sub.id}-${k}`,student:s.id,subject:sub.id,term,value:Math.min(20, 13 + (i*3+j*2+k+term)%7),weight:k+1,title:k ? 'Devoir surveillé' : 'Exercice noté',date:relative(-5-k*8-(2-term)*91)})))))
export const initialAttendance: Attendance[] = [{id:'att1',student:'amina',term:2,type:'Absence',reason:'Rendez-vous médical',justified:true,date:relative(-2)},{id:'att2',student:'noe',term:2,type:'Retard',reason:'Transport',justified:false,date:relative(-1)}]
export const initialNotes: Note[] = [{student:'amina',term:2,text:'Un trimestre solide. Amina participe avec sérieux et peut encore progresser en approfondissant ses raisonnements.'},{student:'noe',term:2,text:'De bonnes bases et des progrès réguliers. Poursuivre les efforts.'}]
export const initialAnnouncements: Announcement[] = [{id:'a1',title:'Rencontre parents–enseignants',body:'Les familles sont invitées à rencontrer l’équipe pédagogique au collège pour faire le point sur le trimestre.',audience:'',date:today()},{id:'a2',title:'Atelier lecture en 6e A',body:'Les élèves peuvent apporter leur livre préféré pour le prochain atelier.',audience:'6a',date:relative(-3)}]
export const initialPayments: Payment[] = [{id:'p1',school:'makala',plan:'Standard',months:3,amount:21000,ref:'DEMO-MOMO-7025',date:today(),status:'En attente'}]
export const effectivePlan = (s: School) => s.end < today() ? 'Découverte' : s.plan
export const weighted = (items: {value:number;weight:number}[]) => {const den=items.reduce((a,b)=>a+b.weight,0);return den ? items.reduce((a,b)=>a+b.value*b.weight,0)/den : null}
export function results(student: string, term: number, grades: Grade[], subjects: Subject[]) {
  return subjects.map(s=>{const entries=grades.filter(g=>g.student===student&&g.term===term&&g.subject===s.id);return {...s,entries,avg:weighted(entries)}})
}
export function average(student: string, term: number, grades: Grade[], subjects: Subject[]) {return weighted(results(student,term,grades,subjects).flatMap(r=>r.avg===null?[]:[{value:r.avg,weight:r.weight}]))}
export function mention(n: number | null) {return n===null?'Non évalué':n>=18?'Excellent':n>=16?'Très bien':n>=14?'Bien':n>=12?'Assez bien':n>=10?'Passable':'Insuffisant'}
