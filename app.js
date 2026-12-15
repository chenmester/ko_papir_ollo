let jatekosPont = 0;
let gepPont = 0;

let felhasznalo=[
        {
            nev : "superadmin",
            email : "superadmin@admin.hu",
            nyeresSzam : 0
        }
    ]
const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexNev = /^[a-zA-Z]+$/;

function adat()
{   
    const EmailErtek = document.getElementById("email").value
    const NevErtek = document.getElementById("nev").value
    try{
        if(NevErtek.length < 8 || NevErtek.length > 20)
        {
            throw "A névnek 8-20 karakterből kell állnia!"
        }
        else if(!regexNev.test(NevErtek))
        {
            throw "A név csak betűkből állhat!"
        }
        else if (NevErtek == "" || EmailErtek == "")
        {
            throw "Kérem töltse ki az összes mezőt!"  
        }
        else if (!regex.test(EmailErtek))
        {
            throw"Kérem adjon meg egy érvényes email címet!"
        }
        else if(felhasznalo.some(felhasznalo => felhasznalo.nev === NevErtek && felhasznalo.email === EmailErtek)){
            jatekosNev = NevErtek
            document.getElementById("form").style.display = "none"
            document.getElementById("container").style.display = "block"
        }
        else if(felhasznalo.some(felhasznalo => felhasznalo.nev !== NevErtek && felhasznalo.email !== EmailErtek)){
            throw"Regisztrálj elöbb hogy betudj jelentkezni"
        }
    }
        catch(hiba){
            document.getElementById("hibauzenet").innerHTML = hiba
            return
        }
}

 
function ujrakezdes(){
    jatekosPont = 0
    gepPont = 0
    nyeresSzam = 0
    document.getElementById("eredmeny").innerHTML = "Eredmény"
    document.getElementById("jatekos").innerHTML = "0"
    document.getElementById("gep").innerHTML = "0"
}
 
function Jatek(elem)
{
    document.getElementById('ko').style.border = "white solid 0px"
    document.getElementById('papir').style.border = "white solid 0px"
    document.getElementById('ollo').style.border = "white solid 0px"
 
    document.getElementById(elem).style.border = "3px solid red"
    let rnd = Math.floor(Math.random() * 3)
    let valasztasok = ["ko", "papir", "ollo"]
    let gepValasztas = valasztasok[rnd]
    const gepKep = document.getElementById("gepKep")
    gepKep.src = `./img/${gepValasztas}.png`
    
let eredmeny ;
    if(jatekosPont == 10 || gepPont == 10){
        alert("A játék véget ért! Nyomja meg az újrakezdés gombot a játék újraindításához.")
        jazekosPont = 10
        gepPont = 10
        document.getElementById('ko').style.border = "white solid 0px"
        document.getElementById('papir').style.border = "white solid 0px"
        document.getElementById('ollo').style.border = "white solid 0px"
        document.getElementById("gepKep").src = `./img/ko.png`
        return
    }
 
    if (elem == "ko")
    {
        if(gepValasztas == "ko")
        {
            eredmeny = "Döntetlen"
        }
        else if(gepValasztas == "papir")
        {
            eredmeny = "Gép nyert"
        }
        else
            eredmeny = jatekosNev + " Nyert"
    }
    else if(elem == "papir")
    {
        if (gepValasztas =="ko")
        {
            eredmeny = jatekosNev + " Nyert"
        }
        else if (gepValasztas == "papir")
        {
            eredmeny = "Döntetlen"
        }
        else eredmeny = "Gép nyert"
    }
    else (elem =="ollo")
 
    if (gepValasztas =="ko")
        {
            eredmeny = "Gép nyert"
        }
        else if (gepValasztas == "papir")
        {
            eredmeny = jatekosNev + " Nyert"
        }
        else eredmeny = "Döntetlen"
     
    if (eredmeny != "Gép nyert" && eredmeny != "Döntetlen")
      {
        jatekosPont++
        document.getElementById("jatekos").innerHTML = jatekosPont
        nyeresSzam++
      }
       
    else if (eredmeny == "Gép nyert")
    {   
        gepPont++
        document.getElementById("gep").innerHTML = gepPont
    }
       
    document.getElementById("eredmeny").innerHTML = "Eredmény: "  + eredmeny
    console.log(`A gép választása: ${gepValasztas}, Játékos választása: ${elem}, Az eredmény: ${eredmeny} , Gép pontja: ${gepPont}, Játékos pontja: ${jatekosPont}`)
}

function regisztralas(){

    const regNev = document.getElementById("nev").value;
    const regEmail = document.getElementById("email").value;
    
    try{
        if(regNev.length < 8 || regNev.length > 20){
            throw "A névnek 8-20 karakterből kell állnia!"
        }
        else if(!regexNev.test(regNev))
        {
            throw "A név csak betűkből állhat!"
        }
        else if (regNev == "" || regEmail == "")
        {
            throw "Kérem töltse ki az összes mezőt!"  
        }
        else if (!regex.test(regEmail))
        {
            throw"Kérem adjon meg egy érvényes email címet!"
        }
        else{
            if(felhasznalo.some(felhasznalo => felhasznalo.nev === regNev)){
                throw"Felhasználó név már letezik"
            }
            else if(felhasznalo.some(felhasznalo => felhasznalo.email === regEmail)){
                throw"Email már létezik"
            }
            else{
                felhasznalo.push({
                nev : regNev,
                email :regEmail,
                nyeresSzam : 0
                })
                throw"Sikeres regisztrálás"
            } 
        }
    }
    catch(hiba){
        document.getElementById("hibauzenet").innerHTML = hiba
        return
    }
    

}
