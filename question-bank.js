/* Extensible worksheet families for the 2_v11 handout and number fluency. */
(function(){
  const rows = [
    ['Q01','Algebra & Functions','Expand a single bracket','k(ax + b)','linear',{sign:1},['Expand'],'Distribute a constant across a linear expression.'],
    ['Q02','Algebra & Functions','Expand two bracketed terms','k(ax + b) ± m(cx + d)','two-linear',{},['Expand'],'Expand two separate brackets, then collect like terms.'],
    ['Q03','Algebra & Functions','Two binomials: positive constants','(ax + b)(cx + d)','binomial',{pattern:'positive'},['Expand'],'Four products; all terms are positive.'],
    ['Q04','Algebra & Functions','Two binomials: negative constants','(ax − b)(cx − d)','binomial',{pattern:'negative'},['Expand'],'Both cross-products are negative; the constant is positive.'],
    ['Q05','Algebra & Functions','Two binomials: mixed signs','(ax + b)(cx − d)','binomial',{pattern:'mixed'},['Expand'],'Opposite signs; vary which cross-product is larger.'],
    ['Q06','Algebra & Functions','Square a monic binomial','(x ± b)²','binomial',{pattern:'monic-square'},['Expand'],'Recognise the equal cross-products and doubled middle term.'],
    ['Q07','Algebra & Functions','Square a non-monic binomial','(ax ± b)²','binomial',{pattern:'square-positive'},['Expand'],'Square the first term, double the product, square the constant.'],
    ['Q08','Algebra & Functions','Expand conjugate factors','(ax + b)(ax − b)','binomial',{pattern:'difference-squares'},['Expand'],'The middle terms cancel.'],
    ['Q09','Algebra & Functions','Linear equations: one bracket','a(x + b) = c','linear-equation',{level:'brackets'},['Solve'],'Expand or divide first, then isolate x.'],
    ['Q10','Algebra & Functions','Linear equations: fractions','(ax + b) / c = d','denominator',{mode:'numerator'},['Solve'],'Clear the denominator before solving.'],
    ['Q11','Algebra & Functions','Brackets on both sides','a(x + b) = c(x + d)','linear-equation',{level:'both'},['Solve'],'Expand, collect x-terms, and isolate x.'],
    ['Q12','Algebra & Functions','Brackets and extra terms','a(x + b) + c = d(x − e) + f','linear-equation',{level:'both'},['Solve'],'Expand both sides and collect terms.'],
    ['Q13','Algebra & Functions','Complete the square: no constant','x² + bx','complete-square',{leading:'monic',constant:false},['Complete the square'],'Add and subtract the square of half the x-coefficient.'],
    ['Q14','Algebra & Functions','Complete the square: monic with constant','x² + bx + c','complete-square',{leading:'monic',constant:true},['Complete the square'],'Rewrite as a perfect square plus or minus a constant.'],
    ['Q15','Algebra & Functions','Complete the square: square leading coefficient','ax² + bx + c','complete-square',{leading:'non-monic',constant:true},['Complete the square'],'Factor the leading coefficient before completing the square.'],
    ['Q16','Algebra & Functions','Grouping: fully aligned','ax + ay + bx + by','grouping',{order:'aligned'},['Factorise'],'Factor each pair, then take out the common bracket.'],
    ['Q17','Algebra & Functions','Grouping: swap the middle pair','axy + b + by + ax','grouping',{order:'nearly'},['Factorise'],'Reorder the middle terms; retain their signs.'],
    ['Q18','Algebra & Functions','Grouping: unfriendly order','axy + b + ax + by','grouping',{order:'jumbled'},['Factorise'],'Choose pairs that reveal a common binomial factor.'],
    ['Q19','Algebra & Functions','Starts with 1: same-sign factors','(x ± b)(cx ± d)','binomial',{pattern:'start-one-same'},['Expand'], 'A unit x-coefficient in the first factor.'],
    ['Q20','Algebra & Functions','Ends with 1: same-sign factors','(ax ± 1)(cx ± 1)','binomial',{pattern:'unit-last-same'},['Expand'],'The constant terms are units.'],
    ['Q21','Algebra & Functions','Starts with 1: mixed signs','(x ± b)(cx ∓ d)','binomial',{pattern:'start-one-mixed'},['Expand'],'Mixed signs with a monic first factor.'],
    ['Q22','Algebra & Functions','Ends with opposite unit terms','(ax ± 1)(cx ∓ 1)','binomial',{pattern:'end-minus-one-mixed'},['Expand'],'Opposite unit constants give a negative constant term.'],
    ['Q23','Algebra & Functions','End coefficients sum to the middle','(ax + b)(x + 1)','binomial',{pattern:'sum-positive'},['Expand','Factorise'],'The middle coefficient is the sum of the end coefficients.'],
    ['Q24','Algebra & Functions','Mixed signs: compare the cross-products','(ax + b)(x − 1)','binomial',{pattern:'difference-positive'},['Expand','Factorise'],'The larger cross-product determines the middle sign.'],
    ['Q25','Algebra & Functions','Unit diagonal: same signs','(ax + 1)(x + b)','binomial',{pattern:'unit-diagonal-same'},['Expand','Factorise'],'The unit terms sit on a diagonal.'],
    ['Q26','Algebra & Functions','Unit diagonal: mixed signs','(ax − 1)(x + b)','binomial',{pattern:'unit-diagonal-mixed'},['Expand','Factorise'],'The unit terms sit on a diagonal and have opposite signs.'],
    ['Q27','Algebra & Functions','Perfect squares: monic','(x ± b)²','binomial',{pattern:'monic-square'},['Expand','Factorise'],'Monic perfect-square trinomials.'],
    ['Q28','Algebra & Functions','Perfect squares: non-monic','(ax ± b)²','binomial',{pattern:'square-positive'},['Expand','Factorise'],'Non-monic perfect-square trinomials.'],
    ['Q29','Algebra & Functions','Difference of squares: monic','(x + b)(x − b)','binomial',{pattern:'monic-difference'},['Expand','Factorise'],'The middle terms cancel.'],
    ['Q30','Algebra & Functions','Difference of squares: non-monic','(ax + b)(ax − b)','binomial',{pattern:'difference-squares'},['Expand','Factorise'],'A non-monic difference of two squares.'],
    ['Q31','Algebra & Functions','Common factors: linear and quadratic','HCF(ax + b)','hcf',{},['Factorise'],'Take out the numerical or algebraic HCF first.'],
    ['Q32','Algebra & Functions','Quadratics with a numerical HCF','HCF × quadratic','hcf',{},['Factorise'],'Find the numerical HCF, then factorise the quadratic.'],
    ['Q33','Algebra & Functions','Repeated primes in the end coefficients','Ax² + Bx + C','factor',{pattern:'positive'},['Factorise'],'Use repeated prime factors when placing coefficients.'],
    ['Q34','Algebra & Functions','Prime-power multiplicity','Ax² + Bx + C','factor',{pattern:'positive'},['Factorise'],'Track how many times each prime appears.'],
    ['Q35','Algebra & Functions','Isolate repeated factors','Ax² + Bx + C','factor',{pattern:'mixed-positive'},['Factorise'],'Extract common factors before looking for a trinomial pattern.'],
    ['Q36','Algebra & Functions','General factorisation','Ax² + Bx + C','factor',{pattern:'positive'},['Factorise'],'Place factors and split the middle term.'],
    ['Q37','Algebra & Functions','General factorisation: mixed signs','Ax² + Bx + C','factor',{pattern:'mixed'},['Factorise'],'Choose signs from the product and middle coefficient.'],
    ['Q38','Algebra & Functions','General factorisation: more demanding','Ax² + Bx + C','factor',{pattern:'mixed-negative'},['Factorise'],'Work with non-unit leading coefficients and mixed signs.'],
    ['Q39','Algebra & Functions','General factorisation: composite coefficients','Ax² + Bx + C','factor',{pattern:'positive'},['Factorise'],'Allow composite coefficient pairs.'],
    ['Q40','Geometry & Trigonometry','Right triangles: calculate area','A = ½bh','triangle',{mode:'right'},['Calculate'],'Use the perpendicular base and height.'],
    ['Q41','Geometry & Trigonometry','Triangles: perpendicular height','A = ½bh','triangle',{mode:'height'},['Calculate'],'Use a perpendicular height even when it falls outside the triangle.'],
    ['Q42','Geometry & Trigonometry','Triangles: find the height','h = 2A / b','triangle',{mode:'find-height'},['Find'],'Rearrange the area formula to find the height.'],
    ['Q43','Geometry & Trigonometry','Circles: area and circumference','A = πr²; C = 2πr','circle',{mode:'area-circumference'},['Calculate'],'Give exact answers in terms of π and the requested decimal approximation.'],
    ['Q44','Geometry & Trigonometry','Rectangular frames','Outer area − inner area','frame',{},['Calculate'],'Find the shaded frame area by subtraction.'],
    ['Q45','Geometry & Trigonometry','Circular rings','π(R² − r²)','ring',{},['Calculate'],'Subtract the inner circle area from the outer circle area.'],
    ['Q46','Geometry & Trigonometry','Semicircle and triangle','½πr² + ½bh','semicircle-triangle',{},['Calculate'],'Combine the semicircle and triangle areas.'],
    ['Q47','Number','Proportion','a / b = c / d','proportion',{mode:'direct'},['Solve'],'Cross-multiply and isolate the unknown.'],
    ['Q48','Algebra & Functions','Find x in a proportion','a / x = c / d','proportion',{mode:'cross'},['Solve'],'The unknown may appear in any position.'],
    ['Q49','Number','Absolute and relative comparison','amount and percentage','percentage',{},['Calculate'],'Distinguish the money amount from the percentage.'],
    ['Q50','Number','Money: discount and sale price','original × (1 − rate)','money',{},['Calculate'],'Find a discount, sale price or original price.']
  ];
  window.WCM_V11 = rows.map(function(r){
    const c={id:'main',title:r[2],form:r[3],kind:r[4],desc:r[7],operations:r[6]};
    Object.keys(r[5]||{}).forEach(function(k){c[k]=r[5][k]});
    return {code:r[0],strand:r[1],title:r[2],description:r[7],operations:r[6],cases:[c]};
  });
  window.WCM_NUMBER = [{
    code:'NM01',strand:'Number',title:'Written multiplication',description:'Choose the digit pattern separately from multiplication. Easy is one digit by two digits with no carry; medium has one carry; hard carries in both places.',operations:['Calculate'],cases:[
      {id:'mult-easy',title:'Easy · one digit × two digits · no carry',form:'34 × 2',kind:'multiplication',level:'easy',operations:['Calculate'],desc:'Every partial product stays below ten.'},
      {id:'mult-medium',title:'Mid · larger digits · no carry',form:'11 × 8',kind:'multiplication',level:'medium',operations:['Calculate'],desc:'Use larger digits while keeping both digit products below ten.'},
      {id:'mult-hard',title:'Hard · one digit × two digits · with a carry',form:'27 × 3',kind:'multiplication',level:'hard',operations:['Calculate'],desc:'A carry in either place makes this a hard case.'},
      {id:'mult-two-digit',title:'High · two-digit by two-digit',form:'34 × 27',kind:'multiplication',level:'two-digit',operations:['Calculate'],desc:'Use a place-value layout and add the partial products.'}
    ]
  }];
})();
