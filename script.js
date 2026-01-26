let standardMonthlySchoolNaira = 500
let premiumMonthlySchoolNaira = 1250
let standardMonthlyBusinessNaira = 2000
let premiumMonthlyBusinessNaira = 5000

let month = document.getElementById("month");
let school = document.getElementById("school");
let business = document.getElementById("business");
let year = document.getElementById("year");
let currency = [document.getElementById("ngn"), document.getElementById("usd"), document.getElementById("gbp"), document.getElementById("eur")]
let standardPrice = document.getElementById("standardPrice");
let premiumPrice = document.getElementById("premiumPrice");

document.addEventListener("DOMContentLoaded", function(){
    month.click();
    school.click();
    currency[0].click();
    document.getElementById("tableButton").click();
}
)

month.addEventListener("click", function (){
    this.classList.remove("inactive");
    this.classList.add("current");
    year.classList.remove("current");
    year.classList.add("inactive");

    if(school.classList.contains("selected") )
    {
        if (currency[0].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlySchoolNaira + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlySchoolNaira + ".00";
        }
        else if (currency[1].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "$"+ standardMonthlySchoolNaira*0.0013;
            premiumPrice.innerHTML = "$"+ 1.63;
        }
        else if (currency[2].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlySchoolNaira*0.001 + "0";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlySchoolNaira*0.001;
        }
        else
        {
            standardPrice.innerHTML = "&#8364;"+ standardMonthlySchoolNaira*0.0012 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 1.5 + "0";
        }
    }
    else if(business.classList.contains("selected")){
        if (currency[0].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlyBusinessNaira + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlyBusinessNaira + ".00";
        }
        else if (currency[1].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "$"+ standardMonthlyBusinessNaira*0.0013 + "0";
            premiumPrice.innerHTML = "$"+ premiumMonthlyBusinessNaira*0.0013 + "0";
        }
        else if (currency[2].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlyBusinessNaira*0.001 + ".00";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlyBusinessNaira*0.001 + ".00";
        }
        else
        {
            standardPrice.innerHTML = "&#8364;"+ standardMonthlyBusinessNaira*0.0012 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 6. + ".00";
        }
    }
})

year.addEventListener("click", function (){
    this.classList.remove("inactive");
    this.classList.add("current");
    month.classList.remove("current");
    month.classList.add("inactive");

    if(school.classList.contains("selected") )
    {
        if (currency[0].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlySchoolNaira*12 + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlySchoolNaira*12 + ".00";
        }
        else if (currency[1].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "$"+ 7.8 +"0";
            premiumPrice.innerHTML = "$"+ 1.63*12;
        }
        else if (currency[2].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlySchoolNaira*0.001*12 + ".00";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlySchoolNaira*0.001*12 + ".00";
        }
        else
        {
            standardPrice.innerHTML = "&#8364;"+ 7.2 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 1.5*12 + ".00";
        }
    }
    else if(business.classList.contains("selected")){
        if (currency[0].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlyBusinessNaira*12 + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlyBusinessNaira*12 + ".00";
        }
        else if (currency[1].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "$"+ 31.2+ "0";
            premiumPrice.innerHTML = "$"+ premiumMonthlyBusinessNaira*0.0013*12 + ".00";
        }
        else if (currency[2].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlyBusinessNaira*0.001*12 + ".00";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlyBusinessNaira*0.001*12 + ".00";
        }
        else
        {
            standardPrice.innerHTML = "&#8364;"+ 28.8 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 6*12 + ".00";
        }
    }
})



currency[0].addEventListener("click", function (){
    for (let i = 0 ; i < 4; i++)
    {
        currency[i].classList.remove("selectedCurrency");
        currency[i].classList.add("unselectedCurrency");
    }
    this.classList.remove("unselectedCurrency");
    this.classList.add("selectedCurrency");
    
    if(school.classList.contains("selected") )
    {
        if (month.classList.contains("current"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlySchoolNaira + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlySchoolNaira + ".00";
        }
        else if (year.classList.contains("current"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlySchoolNaira*12 + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlySchoolNaira*12 + ".00";
        }
    }
    else if(business.classList.contains("selected")){
        if (month.classList.contains("current"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlyBusinessNaira + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlyBusinessNaira + ".00";
        }
        else if (year.classList.contains("current"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlyBusinessNaira*12 + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlyBusinessNaira*12 + ".00";
        }
    }
})

currency[1].addEventListener("click", function (){
    for (let i = 0 ; i < 4; i++)
    {
        currency[i].classList.remove("selectedCurrency");
        currency[i].classList.add("unselectedCurrency");
    }
    this.classList.remove("unselectedCurrency");
    this.classList.add("selectedCurrency");
    
    if(school.classList.contains("selected") )
    {
        if (month.classList.contains("current"))
        {
            standardPrice.innerHTML = "$"+ standardMonthlySchoolNaira*0.0013;
            premiumPrice.innerHTML = "$"+ 1.63;
        }
        else if (year.classList.contains("current"))
        {
            standardPrice.innerHTML = "$"+ 7.8 +"0";
            premiumPrice.innerHTML = "$"+ 1.63*12;
        }
    }
    else if(business.classList.contains("selected")){
        if (month.classList.contains("current"))
        {
            standardPrice.innerHTML = "$"+ standardMonthlyBusinessNaira*0.0013 + "0";
            premiumPrice.innerHTML = "$"+ premiumMonthlyBusinessNaira*0.0013 + "0";
        }
        else if (year.classList.contains("current"))
        {
            standardPrice.innerHTML = "$"+ 31.2+ "0";
            premiumPrice.innerHTML = "$"+ premiumMonthlyBusinessNaira*0.0013*12 + ".00";
        }
    }
})

currency[2].addEventListener("click", function (){
    for (let i = 0 ; i < 4; i++)
    {
        currency[i].classList.remove("selectedCurrency");
        currency[i].classList.add("unselectedCurrency");
    }
    this.classList.remove("unselectedCurrency");
    this.classList.add("selectedCurrency");

    if(school.classList.contains("selected") )
    {
        if (month.classList.contains("current"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlySchoolNaira*0.001 + "0";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlySchoolNaira*0.001;
        }
        else if (year.classList.contains("current"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlySchoolNaira*0.001*12 + ".00";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlySchoolNaira*0.001*12 + ".00";
        }
    }
    else if(business.classList.contains("selected")){
        if (month.classList.contains("current"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlyBusinessNaira*0.001 + ".00";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlyBusinessNaira*0.001 + ".00";
        }
        else if (year.classList.contains("current"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlyBusinessNaira*0.001*12 + ".00";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlyBusinessNaira*0.001*12 + ".00";
        }
    }
    
})

currency[3].addEventListener("click", function (){
    for (let i = 0 ; i < 4; i++)
    {
        currency[i].classList.remove("selectedCurrency");
        currency[i].classList.add("unselectedCurrency");
    }
    this.classList.remove("unselectedCurrency");
    this.classList.add("selectedCurrency");
    
    if(school.classList.contains("selected") )
    {
        if (month.classList.contains("current"))
        {
            standardPrice.innerHTML = "&#8364;"+ standardMonthlySchoolNaira*0.0012 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 1.5 + "0";
        }
        else if (year.classList.contains("current"))
        {
            standardPrice.innerHTML = "&#8364;"+ 7.2 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 1.5*12 + ".00";
        }
    }
    else if(business.classList.contains("selected")){
        if (month.classList.contains("current"))
        {
           standardPrice.innerHTML = "&#8364;"+ standardMonthlyBusinessNaira*0.0012 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 6. + ".00";
        }
        else if (year.classList.contains("current"))
        {
            standardPrice.innerHTML = "&#8364;"+ 28.8 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 6*12 + ".00";
        }
    }
})



school.addEventListener("click", function (){
    this.classList.remove("notSelected");
    this.classList.add("selected");
    business.classList.remove("selected");
    business.classList.add("notSelected");

    if(month.classList.contains("current") )
    {
        if (currency[0].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlySchoolNaira + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlySchoolNaira + ".00";
        }
        else if (currency[1].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "$"+ standardMonthlySchoolNaira*0.0013;
            premiumPrice.innerHTML = "$"+ 1.63;
        }
        else if (currency[2].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlySchoolNaira*0.001 + "0";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlySchoolNaira*0.001;
        }
        else
        {
            standardPrice.innerHTML = "&#8364;"+ standardMonthlySchoolNaira*0.0012 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 1.5 + "0";
        }
    }
    else if(year.classList.contains("current")){
        if (currency[0].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlySchoolNaira*12 + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlySchoolNaira*12 + ".00";
        }
        else if (currency[1].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "$"+ 7.8 +"0";
            premiumPrice.innerHTML = "$"+ 1.63*12;
        }
        else if (currency[2].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlySchoolNaira*0.001*12 + ".00";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlySchoolNaira*0.001*12 + ".00";
        }
        else
        {
            standardPrice.innerHTML = "&#8364;"+ 7.2 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 1.5*12 + ".00";
        }
    }
})

business.addEventListener("click", function (){
    this.classList.remove("notSelected");
    this.classList.add("selected");
    school.classList.remove("selected");
    school.classList.add("notSelected");

    if(month.classList.contains("current") )
    {
        if (currency[0].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlyBusinessNaira + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlyBusinessNaira + ".00";
        }
        else if (currency[1].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "$"+ standardMonthlyBusinessNaira*0.0013 + "0";
            premiumPrice.innerHTML = "$"+ premiumMonthlyBusinessNaira*0.0013 + "0";
        }
        else if (currency[2].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlyBusinessNaira*0.001 + ".00";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlyBusinessNaira*0.001 + ".00";
        }
        else
        {
            standardPrice.innerHTML = "&#8364;"+ standardMonthlyBusinessNaira*0.0012 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 6. + ".00";
        }
    }
    else if(year.classList.contains("current")){
        if (currency[0].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#8358;"+ standardMonthlyBusinessNaira*12 + ".00";
            premiumPrice.innerHTML = "&#8358;"+ premiumMonthlyBusinessNaira*12 + ".00";
        }
        else if (currency[1].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "$"+ 31.2+ "0";
            premiumPrice.innerHTML = "$"+ premiumMonthlyBusinessNaira*0.0013*12 + ".00";
        }
        else if (currency[2].classList.contains("selectedCurrency"))
        {
            standardPrice.innerHTML = "&#163;"+ standardMonthlyBusinessNaira*0.001*12 + ".00";
            premiumPrice.innerHTML = "&#163;"+ premiumMonthlyBusinessNaira*0.001*12 + ".00";
        }
        else
        {
            standardPrice.innerHTML = "&#8364;"+ 28.8 + "0";
            premiumPrice.innerHTML = "&#8364;"+ 6*12 + ".00";
        }
    }
})

document.getElementById("tableButton").addEventListener("click", function (){
    if(document.getElementById("comparePrice").style.display != "none")
    {
        document.getElementById("comparePrice").style.display = "none"
    }
    else 
    {
        document.getElementById("comparePrice").style.display = "flex"
    }
})