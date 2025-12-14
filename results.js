// ============================================
// RESULTS PAGE JAVASCRIPT
// ============================================

// Sample student data structure
const studentsData = {
    2025: [
        { name: 'Aarav Sharma', class: '12th', percentage: '95.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Aarav+S' },
        { name: 'Diya Patel', class: '12th', percentage: '94.2%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Diya+P' },
        { name: 'Arjun Kumar', class: '12th', percentage: '93.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Arjun+K' },
        { name: 'Ananya Singh', class: '11th', percentage: '92.4%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Ananya+S' },
        { name: 'Rohan Verma', class: '11th', percentage: '91.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Rohan+V' },
        { name: 'Ishita Gupta', class: '11th', percentage: '90.8%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Ishita+G' },
        { name: 'Kabir Reddy', class: '10th', percentage: '96.2%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Kabir+R' },
        { name: 'Saanvi Mehta', class: '10th', percentage: '95.4%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Saanvi+M' },
        { name: 'Vihaan Joshi', class: '10th', percentage: '94.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Vihaan+J' },
        { name: 'Aisha Khan', class: '9th', percentage: '93.2%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Aisha+K' },
        { name: 'Advait Rao', class: '9th', percentage: '92.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Advait+R' },
        { name: 'Myra Desai', class: '9th', percentage: '91.4%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Myra+D' },
    ],
    2024: [
        { name: 'Riya Kapoor', class: '12th', percentage: '94.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Riya+K' },
        { name: 'Aditya Nair', class: '12th', percentage: '93.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Aditya+N' },
        { name: 'Kiara Malhotra', class: '12th', percentage: '92.4%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Kiara+M' },
        { name: 'Shaurya Iyer', class: '11th', percentage: '91.2%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Shaurya+I' },
        { name: 'Navya Pillai', class: '11th', percentage: '90.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Navya+P' },
        { name: 'Arnav Bose', class: '11th', percentage: '89.8%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Arnav+B' },
        { name: 'Tara Chatterjee', class: '10th', percentage: '95.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Tara+C' },
        { name: 'Reyansh Sinha', class: '10th', percentage: '94.2%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Reyansh+S' },
        { name: 'Aadhya Banerjee', class: '10th', percentage: '93.4%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Aadhya+B' },
        { name: 'Vivaan Ghosh', class: '9th', percentage: '92.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Vivaan+G' },
        { name: 'Ira Mukherjee', class: '9th', percentage: '91.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Ira+M' },
        { name: 'Dhruv Sen', class: '9th', percentage: '90.4%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Dhruv+S' },
    ],
    2023: [
        { name: 'Priya Agarwal', class: '12th', percentage: '93.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Priya+A' },
        { name: 'Karan Saxena', class: '12th', percentage: '92.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Karan+S' },
        { name: 'Zara Ali', class: '12th', percentage: '91.4%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Zara+A' },
        { name: 'Ayaan Sheikh', class: '11th', percentage: '90.2%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Ayaan+S' },
        { name: 'Mira Choudhury', class: '11th', percentage: '89.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Mira+C' },
        { name: 'Yash Pandey', class: '11th', percentage: '88.8%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Yash+P' },
        { name: 'Siya Bhatt', class: '10th', percentage: '94.4%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Siya+B' },
        { name: 'Atharv Jain', class: '10th', percentage: '93.2%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Atharv+J' },
        { name: 'Pari Mishra', class: '10th', percentage: '92.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Pari+M' },
        { name: 'Rudra Tiwari', class: '9th', percentage: '91.4%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Rudra+T' },
        { name: 'Anvi Dubey', class: '9th', percentage: '90.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Anvi+D' },
        { name: 'Shiv Tripathi', class: '9th', percentage: '89.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Shiv+T' },
    ],
    2022: [
        { name: 'Nisha Yadav', class: '12th', percentage: '92.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Nisha+Y' },
        { name: 'Lakshya Chauhan', class: '12th', percentage: '91.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Lakshya+C' },
        { name: 'Avni Rawat', class: '12th', percentage: '90.4%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Avni+R' },
        { name: 'Pranav Bisht', class: '11th', percentage: '89.2%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Pranav+B' },
        { name: 'Shanaya Thakur', class: '11th', percentage: '88.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Shanaya+T' },
        { name: 'Aryan Negi', class: '11th', percentage: '87.8%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Aryan+N' },
        { name: 'Kavya Bhardwaj', class: '10th', percentage: '93.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Kavya+B' },
        { name: 'Sarthak Joshi', class: '10th', percentage: '92.4%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Sarthak+J' },
        { name: 'Disha Sharma', class: '10th', percentage: '91.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Disha+S' },
        { name: 'Aarav Pant', class: '9th', percentage: '90.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Aarav+P' },
        { name: 'Riya Semwal', class: '9th', percentage: '89.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Riya+S' },
        { name: 'Kabir Arya', class: '9th', percentage: '88.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Kabir+A' },
    ],
    2021: [
        { name: 'Meera Kohli', class: '12th', percentage: '91.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Meera+K' },
        { name: 'Ishaan Sethi', class: '12th', percentage: '90.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Ishaan+S' },
        { name: 'Samaira Bhatia', class: '12th', percentage: '89.4%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Samaira+B' },
        { name: 'Veer Khanna', class: '11th', percentage: '88.2%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Veer+K' },
        { name: 'Aanya Grover', class: '11th', percentage: '87.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Aanya+G' },
        { name: 'Nirvaan Ahuja', class: '11th', percentage: '86.8%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Nirvaan+A' },
        { name: 'Pihu Sood', class: '10th', percentage: '92.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Pihu+S' },
        { name: 'Aarush Bajaj', class: '10th', percentage: '91.4%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Aarush+B' },
        { name: 'Nitya Anand', class: '10th', percentage: '90.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Nitya+A' },
        { name: 'Shivansh Gill', class: '9th', percentage: '89.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Shivansh+G' },
        { name: 'Anika Kaur', class: '9th', percentage: '88.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Anika+K' },
        { name: 'Reyansh Dhawan', class: '9th', percentage: '87.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Reyansh+D' },
    ],
    2020: [
        { name: 'Tanvi Chopra', class: '12th', percentage: '90.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Tanvi+C' },
        { name: 'Aaditya Vohra', class: '12th', percentage: '89.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Aaditya+V' },
        { name: 'Kiara Talwar', class: '12th', percentage: '88.4%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Kiara+T' },
        { name: 'Darsh Oberoi', class: '11th', percentage: '87.2%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Darsh+O' },
        { name: 'Myra Chawla', class: '11th', percentage: '86.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Myra+C' },
        { name: 'Advay Khurana', class: '11th', percentage: '85.8%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Advay+K' },
        { name: 'Sara Luthra', class: '10th', percentage: '91.6%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Sara+L' },
        { name: 'Arnav Madan', class: '10th', percentage: '90.4%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Arnav+M' },
        { name: 'Ira Kapoor', class: '10th', percentage: '89.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Ira+K' },
        { name: 'Vivaan Mittal', class: '9th', percentage: '88.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Vivaan+M' },
        { name: 'Diya Sachdeva', class: '9th', percentage: '87.8%', image: 'https://via.placeholder.com/280x280/1e40af/ffffff?text=Diya+S' },
        { name: 'Arjun Bedi', class: '9th', percentage: '86.6%', image: 'https://via.placeholder.com/280x280/3b82f6/ffffff?text=Arjun+B' },
    ]
};

// Current filter state
let currentYear = 2025;
let currentFilter = 'all';

// Initialize results page
function initializeResults(year) {
    currentYear = year;

    // Set up filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            // Get filter value
            currentFilter = this.getAttribute('data-class');

            // Display filtered students
            displayStudents(currentYear, currentFilter);
        });
    });

    // Display all students initially
    displayStudents(year, 'all');
}

// Display students based on filter
function displayStudents(year, classFilter) {
    const studentsGrid = document.getElementById('studentsGrid');

    if (!studentsGrid) return;

    // Get students for the year
    const students = studentsData[year] || [];

    // Filter students by class
    let filteredStudents = students;
    if (classFilter !== 'all') {
        filteredStudents = students.filter(student => student.class === classFilter);
    }

    // Clear grid
    studentsGrid.innerHTML = '';

    // Check if there are results
    if (filteredStudents.length === 0) {
        studentsGrid.innerHTML = `
            <div class="no-results">
                <h3>No Results Found</h3>
                <p>No students found for the selected class.</p>
            </div>
        `;
        return;
    }

    // Create student cards
    filteredStudents.forEach((student, index) => {
        const card = document.createElement('div');
        card.className = 'student-card';
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        card.innerHTML = `
            <img src="${student.image}" alt="${student.name}" class="student-image">
            <div class="student-info">
                <h3 class="student-name">${student.name}</h3>
                <p class="student-class">Class ${student.class}</p>
                <div class="student-result">
                    <span class="result-label">Percentage</span>
                    <span class="result-value">${student.percentage}</span>
                </div>
            </div>
        `;

        studentsGrid.appendChild(card);

        // Animate card entrance
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// Export function for use in HTML files
if (typeof window !== 'undefined') {
    window.initializeResults = initializeResults;
}
