/* Resume page: print trigger, compact/detailed view toggle, and plain-text download (jQuery) */
$(function () {
  $('#print-resume-btn').on('click', function () {
    window.print();
  });

  $('#toggle-density-btn').on('click', function () {
    var $sheet = $('#resume-sheet');
    var isCompact = $sheet.toggleClass('is-compact').hasClass('is-compact');
    $(this).text(isCompact ? 'Show full details' : 'Compact view');
  });

  $('#download-txt-btn').on('click', function () {
    var lines = [
      'ADITHYA',
      'B.E. Computer Science & Engineering (5th Semester)',
      'Hassan, Karnataka, India | adithyaadithya2662@gmail.com',
      '------------------------------------------------------------',
      '',
      'OBJECTIVE',
      'Dedicated 5th Semester Computer Science & Engineering student at Rajeev Institute of Technology, Hassan, seeking an internship or entry-level opportunity to apply web development, programming, and problem-solving skills.',
      '',
      'EDUCATION',
      '1. Rajeev Institute of Technology, Hassan, Karnataka',
      '   Bachelor of Engineering in Computer Science & Engineering (Currently 5th Semester)',
      '2. Hassan Public PU College, Hassan, Karnataka',
      '   Pre-University Course (PUC)',
      '3. CKS Hassan, Hassan, Karnataka',
      '   Schooling (SSLC)',
      '',
      'TECHNICAL SKILLS (ORDERED BY PROFICIENCY)',
      '- HTML5 & Semantic Markup: 94%',
      '- CSS3 & Responsive Layouts: 90%',
      '- C Programming: 88%',
      '- JavaScript (ES6+): 86%',
      '- SQL & Relational Databases: 84%',
      '- jQuery: 83%',
      '- Data Structures & Algorithms: 82%',
      '- Java (OOP): 79%',
      '- Python: 78%',
      '- Operating Systems: 76%',
      '- Git & GitHub: 75%',
      '- Database Management Systems: 74%',
      '- Computer Networks: 72%',
      '',
      'PROJECTS',
      '- RIT Student Academic Portal (HTML5, CSS3, JavaScript, jQuery)',
      '- Sorting & Graph Algorithm Visualizer (JavaScript, jQuery, HTML5, CSS3)',
      '- College Library DBMS Interface (SQL, MySQL, HTML5, CSS3)',
      '- Hassan District Heritage Guide (HTML5, CSS3, jQuery)',
      '- Student Record Manager (C, File Handling)',
      '',
      'PERSONAL DETAILS',
      'Name: Adithya',
      'Native Place: Hassan, Karnataka',
      'Languages Known: Kannada, English, Hindi',
      'Email: adithyaadithya2662@gmail.com'
    ];

    var blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'Adithya_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });
});
