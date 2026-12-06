let employee = {
    name : "Rahul",
    age : 30,
    department : "QA",
    experience : 5
};

//Dot notation
console.log(employee.name);  // employee name
console.log(employee.department); //employee department
console.log(employee.experience); //employee experience

//modify existing property age 

employee.age = 27;
console.log(employee.age);

//add new property in object

employee.location = "bengaluru";
console.log(employee.location);

// delete an existing property from object

delete employee.location;

console.log(employee.location); //deleted property will show as undefined when printed.

console.log(employee);


//using bracket notation here.

console.log(employee["age"]);
console.log(employee["department"]);

//nested objects below

let student = {
    name:"karthik",
    age:10,
    address: {
        pincode:38532,
        town :"afksij"
    }
}

console.log(student["age"]); //to get age from student object
console.log(student["address"]["town"]); // to get town of address object nested inside of student
console.log(student.address.town);

//Arrays in objects.

let school = {
    name:"xbuyb",
    phone: 83947832,
    address :{
        pincode:28347883,
        ary : ["hi","hello","array"]
    }
}

console.log(school["address"]["ary"][1]); //index using bracket notation

console.log(school.address.ary[2]);

let tester = {
    name: "Vishnu",
    experience: 4,
    tools: ["Selenium", "Postman", "JIRA"]
};

tester.tools.push("playwright"); //added playwright to the tools array
console.log(tester.tools[3]);
console.log(tester.tools.includes("JAVA")); /// to check presence
console.log(tester["tools"]["length"]);

//Iterating over objects.

let tester1 = {
    name: "Vishnu",
    language: "JavaScript",
    framework: "Playwright",
    experience: 4
};

for(let key in tester1){
    console.log(key+" :"+tester1[key]);
    
}

let keysarray = Object.keys(tester1); //sytaxt Object.keys(objectname)
console.log(keysarray);

let valuearray = Object.values(tester1);
console.log(valuearray);

let entryarray = Object.entries(tester1);
console.log(entryarray);

// Object destructing .

let tester2 = {
    name: "Vishnu",
    language: "JavaScript",
    framework: "Playwright",
    experience: 4
};

let{name,language,framework,experince} = tester2; //destructed object here for direct access for properites.

console.log(name);  // instead of writing tester2.name 
console.log(language); 

let{framework : automationframework} = tester2;
console.log(automationframework);

let {age: testerage} = tester2;
console.log(testerage);

//Spread Operator.

let Trip = ["hyd","manali","tiruapti"];

let stop = [...Trip,"home"];

console.log(stop);

console.log(Trip);

let a = [10, 20, 30];
let b = [...a];

b.push(40);

console.log(a); //10,20,30
console.log(b); //10,20,30,40