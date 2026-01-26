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

    document.getElementById("standardPackage").innerHTML = '<ul class="list-unstyled"><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Report Card</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Assignment</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Bulk Sms</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Mailbox</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Calendar</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Class Attendance</li></ul>'
    document.getElementById("premiumPackage").innerHTML = '<ul class="list-unstyled"><li><img class="" src="ticked.svg" alt="Scholar" width="4%">All Standard Features</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Library Management</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Finance Management</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Human Resource Manager</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Feedback Manager</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Medicals</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Computer Based Test</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Lesson Planner</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Timetable</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Pastoral</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Transport System</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">One-time Custom Report (at onboarding)</li></ul>'
    document.getElementById("enterprisePackage").innerHTML = '<ul class="list-unstyled"><li><img class="" src="ticked.svg" alt="Scholar" width="4%">All Premium Features</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Parent Mobile App</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Custom Request (Unlimited)</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Data Migration</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Priority&nbsp;Support</li></ul>'

    document.getElementById("tablebody").innerHTML = '<tbody><tr><td>Report Card</td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Assignment</td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Bulk Sms</td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Mailbox</td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Calendar</td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Class Attendance</td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>All Standard Features</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Library Management</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Finance Management</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Human Resource Manager</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Feedback Manager</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Medicals</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Computer Based Test</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Lesson Planner</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Timetable</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Pastoral</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Transport System</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>One-time Custom Report (at onboarding)</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>All Premium Features</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Parent Mobile App</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Custom Request (Unlimited)</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Data Migration</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Priority&nbsp;Support</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr></tbody>'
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
    document.getElementById("standardPackage").innerHTML = '<ul class="list-unstyled"><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Finance</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Human Resource Management</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">One-time Training</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Email Support</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Calender</li></ul>'
    document.getElementById("premiumPackage").innerHTML = '<ul class="list-unstyled"><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Finance</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Human Resource Management</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Facility Management</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Staff Daily Reporting</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Biometric Staff Attendance</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Continuous Training Support</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Phone And Email Support</li></ul>'
    document.getElementById("enterprisePackage").innerHTML = '<ul class="list-unstyled"><li><img class="" src="ticked.svg" alt="Scholar" width="4%">All Premium Features</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Custom Request</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">On-Site-Training</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">State-Of-The-Art Website</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Priority Support</li><li><img class="" src="ticked.svg" alt="Scholar" width="4%">Data Migration</li></ul>'

    document.getElementById("tablebody").innerHTML = '<tbody><tr><td>Finance</td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Human Resource Management</td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>One-time Training</td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Email Support</td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Calender</td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Facility Management</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Staff Daily Reporting</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Biometric Staff Attendance</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Continuous Training Support</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Phone And Email Support</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>All Premium Features</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Custom Request</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>On-Site-Training</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>State-Of-The-Art Website</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Priority Support</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr><tr><td>Data Migration</td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="cancel.svg"  alt="Scholar" width="100%"></td><td> <img class="   logo" src="ticked.svg" alt="Scholar" width="100%"></td></tr></tbody>'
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

