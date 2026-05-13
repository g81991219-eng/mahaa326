// دالة الترحيب حسب الوقت مع اسمك
function welcomeGreeting() {
    const hours = new Date().getHours();
    const myName = " مهاء ركاد"; // استبدلي هذا ب اسمك الحقيقي
    let timeMsg = "";

    if (hours < 12) {
        timeMsg = "صباح الخير";
    } else {
        timeMsg = "مساء الخير";
    }

    alert(timeMsg + "! معكم المصممة " + myName + " في موقع كرة السلة.");
}

// دالة تغيير النص (الحكمة الرياضية)
function changeQuote() {
    const mainTitle = document.getElementById("main-text");
    const subText = document.getElementById("sub-text");
    
    mainTitle.innerHTML = "مايكل جوردان يقول:";
    subText.innerHTML = "'لقد فشلت مراراً وتكراراً في حياتي، وهذا هو سبب نجاحي.'";
    subText.style.color = "#ff9800";
    subText.style.fontSize = "22px";
}