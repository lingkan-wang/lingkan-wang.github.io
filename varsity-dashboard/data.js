(() => {
  const groups = {
    'Expressions': ['Evaluate an exponential function','Evaluate numerical expressions with parentheses','Use the order of operations','Simplify expressions with exponents','Evaluate absolute-value expressions','Use numerical expressions to solve word problems'],
    'Complex numbers': ['Add and subtract complex numbers','Multiply complex numbers','Find powers of i','Use the relation i² = −1','Divide complex numbers','Plot complex numbers'],
    'Equations': ['Solve one-step equations','Solve multi-step equations','Solve equations with variables on both sides','Solve absolute-value equations','Write equations from word problems','Solve literal equations'],
    'Systems of equations': ['Solve a system by substitution','Solve a system by elimination','Graph a system of equations','Identify systems with no solution','Model a word problem with a system','Solve a system of three equations'],
    'Quadratic functions': ['Factor a quadratic expression','Solve quadratics by factoring','Complete the square','Use the quadratic formula','Identify a parabola’s vertex','Graph quadratic functions'],
    'Polynomials': ['Add and subtract polynomials','Multiply polynomials','Divide polynomials','Use the remainder theorem','Find polynomial zeros','Describe polynomial end behavior'],
    'Rational expressions': ['Simplify rational expressions','Multiply rational expressions','Add rational expressions','Solve rational equations','Identify a rational function’s domain','Find vertical asymptotes'],
    'Radicals': ['Simplify square roots','Add and subtract radical expressions','Multiply radical expressions','Rationalize a denominator','Solve radical equations','Use rational exponents'],
    'Exponential functions': ['Compare linear and exponential growth','Graph an exponential function','Solve exponential equations','Model exponential growth','Model exponential decay','Interpret an exponential model'],
    'Logarithms': ['Convert between logarithmic and exponential form','Evaluate logarithms','Apply the product rule for logarithms','Apply the quotient rule for logarithms','Solve logarithmic equations','Graph logarithmic functions'],
    'Functions': ['Find a function’s domain and range','Evaluate composite functions','Find an inverse function','Describe function transformations','Compare two functions','Interpret functions in context']
  };
  const skillNames = Object.entries(groups).flatMap(([domain,names]) => names.map(name=>({name,domain})));
  const skills = skillNames.map((skill,index) => {
    const band = index >= 6 && index <= 11 ? 'familiar' : index >= 30 && index <= 35 ? 'mastered' : index < 21 ? 'mastered' : index < 57 ? 'familiar' : 'support';
    const accuracy = band==='mastered' ? 90+index%9 : band==='familiar' ? 70+index%20 : 45+index%22;
    const count = band==='mastered' ? 3+index%8 : 2+index%6;
    return {id:`skill-${index+1}`, ...skill, accuracy,count,band,session:index%4+1,trend:band==='support'?-1:1};
  });
  const examples = {
    subtract:{title:'Subtracting complex numbers',prompt:'(7 + 9i) − (3 + 4i)',steps:['Distribute the minus sign: 7 + 9i − 3 − 4i','Group like terms: (7 − 3) + (9 − 4)i'],answer:'4 + 5i',tip:'Keep the real numbers and the imaginary numbers in separate groups.',questions:['(6 + 8i) − (2 + 3i)','(9 + 5i) − (4 + 7i)','(3 − 2i) − (1 + 4i)'],answers:['4 + 5i','5 − 2i','2 − 6i']},
    multiply:{title:'Multiplying complex numbers',prompt:'(2 + 3i)(1 − 2i)',steps:['Expand: 2 − 4i + 3i − 6i²','Use i² = −1 and combine like terms'],answer:'8 − i',tip:'Expand first, then replace every i² with −1.',questions:['(1 + 2i)(3 − i)','(2 + i)(2 − i)','(3 + 2i)(1 + i)'],answers:['5 + 5i','5','1 + 5i']},
    powers:{title:'Finding powers of i',prompt:'i⁷ = ?',steps:['The powers repeat every four: i, −1, −i, 1','7 leaves a remainder of 3 when divided by 4'],answer:'−i',tip:'Find the remainder when you divide the exponent by four.',questions:['i⁵ = ?','i¹⁰ = ?','i¹¹ = ?'],answers:['i','−1','−i']},
    relation:{title:'Using i² = −1',prompt:'3i² + 5 = ?',steps:['Replace i² with −1','Calculate 3(−1) + 5'],answer:'2',tip:'Substitute i² = −1 before simplifying.',questions:['4i² + 9','2 − 6i²','i⁴ + i²'],answers:['5','8','0']},
    factoring:{title:'Factoring an expression',prompt:'x² + 5x + 6',steps:['Find two numbers that multiply to 6 and add to 5','The numbers are 2 and 3'],answer:'(x + 2)(x + 3)',tip:'Check your answer by multiplying the two factors.',questions:['x² + 7x + 12','x² + 6x + 8','x² − 5x + 6'],answers:['(x + 3)(x + 4)','(x + 2)(x + 4)','(x − 2)(x − 3)']},
    expressions:{title:'Evaluating an expression',prompt:'3 × (4 + 2)²',steps:['Evaluate the parentheses: 4 + 2 = 6','Square first, then multiply: 3 × 36'],answer:'108',tip:'Use parentheses, exponents, multiplication and division, then addition and subtraction.',questions:['2 × (3 + 1)²','(8 − 2) ÷ 3 + 4','5 + 2 × 3²'],answers:['32','6','23']},
    exponential:{title:'Evaluating an exponential function',prompt:'f(x) = 2ˣ. Find f(3).',steps:['Replace x with 3','Calculate 2 × 2 × 2'],answer:'8',tip:'The exponent tells you how many times to multiply the base by itself.',questions:['f(x) = 3ˣ. Find f(2).','f(x) = 2ˣ + 1. Find f(4).','f(x) = 5 × 2ˣ. Find f(2).'],answers:['9','17','20']},
    equations:{title:'Solving an equation',prompt:'3x + 6 = 18',steps:['Subtract 6 from each side: 3x = 12','Divide both sides by 3'],answer:'x = 4',tip:'Do the same operation to both sides to keep the equation balanced.',questions:['2x + 5 = 15','4x − 3 = 9','5x + 10 = 35'],answers:['x = 5','x = 3','x = 5']}
  };
  const sessionSkills = [
    {name:'Add and subtract complex numbers',example:'subtract'},
    {name:'Multiply complex numbers',example:'multiply'},
    {name:'Powers of i',example:'powers'},
    {name:'Use the relation i² = −1',example:'relation'},
    {name:'Factoring expressions',example:'factoring'},
    {name:'Evaluate numerical expressions',example:'expressions'}
  ];
  const masteredSkills = [{name:'Evaluate an exponential function',example:'exponential'},{name:'Solve one-step equations',example:'equations'},{name:'Use the order of operations',example:'expressions'},{name:'Identify factors',example:'factoring'}];
  const sessions = [
    {id:4,date:'2025-06-18',dateLabel:'Jun 18th',title:'Complex Numbers',time:'Wed, Jun 18 · 6:00 pm',month:'Jun',accuracy:78,minutes:45,skills:10,mastered:4,message:'made excellent progress',summary:'The session focused on Algebra II, including complex numbers, factoring and numerical expressions.'},
    {id:3,date:'2025-05-20',dateLabel:'May 20th',title:'Quadratic Functions',time:'Tue, May 20 · 6:00 pm',month:'May',accuracy:74,minutes:42,skills:8,mastered:3,message:'is building confidence',summary:'Alex practiced factoring quadratic expressions, finding roots and checking solutions.'},
    {id:2,date:'2025-05-15',dateLabel:'May 15th',title:'Systems of Equations',time:'Thu, May 15 · 6:00 pm',month:'May',accuracy:70,minutes:43,skills:7,mastered:3,message:'made steady progress',summary:'Alex worked on choosing between substitution and elimination and checking solutions.'},
    {id:1,date:'2025-04-26',dateLabel:'Apr 26th',title:'Algebra Foundations',time:'Sat, Apr 26 · 6:00 pm',month:'Apr',accuracy:65,minutes:39,skills:6,mastered:2,message:'is strengthening the basics',summary:'Alex practiced the order of operations, expressions and one-step equations.'}
  ];
  window.VARSITY_DATA={skills,examples,sessionSkills,masteredSkills,sessions,domains:Object.keys(groups),totalStandards:264};
})();
