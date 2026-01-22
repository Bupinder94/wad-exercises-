function calculateGrade(percentage: number): string | null {
    if (percentage < 0 || percentage > 100) {
        return null;
    } else if (percentage >= 70) {
        return "A";
    } else if (percentage >= 60) {
        return "B";
    } else if (percentage >= 50) {
        return "C";
    } else if (percentage >= 40) {
        return "D";
    } else {
        return "F";
    }
}
console.log(calculateGrade(75));    
console.log(calculateGrade(62));  
console.log(calculateGrade(58));  
console.log(calculateGrade(45));   
console.log(calculateGrade(30));   
console.log(calculateGrade(-5));   
console.log(calculateGrade(120));