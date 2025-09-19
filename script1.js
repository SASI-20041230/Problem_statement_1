const Student_Data = [{id:101, name:"Manikanta", age:20, major:"CSE", gpa:8.79, attendance:90, enrolled:false},
                      {id:102, name:"Sai", age:21, major:"ECE", gpa:8.89, attendance:80, enrolled:true},
                      {id:103, name:"Siva", age:22, major:"EEE", gpa:8.99, attendance:70, enrolled:true},
                      {id:104, name:"SaiKiran", age:23, major:"MECH", gpa:9.09, attendance:60, enrolled:false},
                      {id:105, name:"SaiSri", age:24, major:"CIVIL", gpa:9.19, attendance:50, enrolled:true},
                      {id:106, name:"Prasanth", age:25, major:"IT", gpa:9.29, attendance:40, enrolled:false},
                      {id:107, name:"SaiKrishna", age:26, major:"CSE", gpa:9.39, attendance:30, enrolled:true},
                      {id:108, name:"SaiPrasad", age:27, major:"ECE", gpa:9.49, attendance:20, enrolled:true},
                      {id:109, name:"SaiKumar", age:28, major:"EEE", gpa:9.59, attendance:10, enrolled:false},
                      {id:110, name:"SaiPraveen", age:29, major:"MECH", gpa:9.69, attendance:0, enrolled:true},        
                      {id:111, name:"Rijvan", age:30, major:"CIVIL", gpa:9.79, attendance:90, enrolled:true},
                      {id:112, name:"SaiRam", age:31, major:"IT", gpa:9.89, attendance:80, enrolled:false},
                      {id:113, name:"Sham", age:32, major:"CSE", gpa:9.99, attendance:70, enrolled:true},
                      {id:114, name:"Shashank", age:33, major:"ECE", gpa:7.80, attendance:60, enrolled:true},
                      {id:115, name:"Srikanth", age:34, major:"EEE", gpa:7.90, attendance:50, enrolled:false},];

const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const statusMessage = document.getElementById('statusMessage');
const rosterBody = document.getElementById('rosterBody');

let messageTimeout;


const renderRoster = () => {
    rosterBody.innerHTML = '';
    Student_Data.forEach(student => {
      
        const { id, name, section, major, gpa, attendance, enrolled } = student;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${id}</td>
            <td>${name}</td>
            <td>${section}</td>
            <td>${major}</td>
            <td>${gpa.toFixed(2)}</td>
            <td>${attendance}%</td>
            <td>${enrolled ? 'Enrolled' : 'Not Enrolled'}</td>
        `;
        rosterBody.appendChild(row);
    });
};


const displayMessage = (message, type) => {
    clearTimeout(messageTimeout);
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.style.display = 'block';

    messageTimeout = setTimeout(() => {
        statusMessage.style.display = 'none';
    }, 3000);
};

searchButton.addEventListener('click', () => {
    const query = searchInput.value.trim();

    if (query === '') {
        displayMessage('Please enter a student ID or name.', 'error');
        return;
    }

    const findStudent = (students, query) => {
        return students.find(student => {
            const { id, name } = student;
            const lowerCaseQuery = query.toLowerCase();
            return id.toString() === lowerCaseQuery || name.toLowerCase().includes(lowerCaseQuery);
        });
    };

    const foundStudent = findStudent(students, query);

    if (foundStudent) {
        const { name, enrolled } = foundStudent;
        if (enrolled) {
            displayMessage(`${name} is Enrolled.`, 'success');
        } else {
            displayMessage(`${name} is Not Enrolled.`, 'error');
        }
    } else {
        displayMessage(`Student with ID or Name '${query}' was not found.`, 'error');
    }
});

document.addEventListener('DOMContentLoaded', renderRoster);
