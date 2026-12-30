"use strict";
// Original instructional text, examples, and exercises. Public course outlines establish scope.
const S=(h,t,f="")=>({h,t,f});
const Q=(q,a,h,e,opts)=>({q,a,h,e,opts});
const L=(id,title,goal,lab,blocks,example,trap,qs)=>({id,title,goal,lab,blocks,example,trap,qs});
window.UNITS=[
{title:"Integration foundations",sub:"From sums to exact accumulated change",lessons:[
L("1.1","Calculus I bridge","Rebuild derivative, limit, and algebra tools needed for integration.","taylor",[
 S("Derivatives are local predictions","A derivative gives the slope of the best local linear approximation. The chain rule differentiates a composition: if y=f(g(x)), y′=f′(g(x))g′(x). Reverse this pattern to integrate products containing an inner derivative.","d/dx e^(x²) = 2xe^(x²)"),
 S("Rules you need without hesitation","Power rule: (xⁿ)′=nxⁿ⁻¹. Product rule: (uv)′=u′v+uv′. Quotient rule: (u/v)′=(u′v−uv′)/v². exp, log, sine and cosine derivatives recur throughout MATH138."),
 S("Limits and asymptotic comparison","Before applying a theorem, identify where functions are defined and where limits are taken. For positive n, n³ grows faster than ln n; eⁿ grows faster than any fixed power of n. Use the squeeze theorem on bounded oscillations divided by n."),
 S("Trig and algebra repair kit","sin²x+cos²x=1; 1+tan²x=sec²x. Factor/reduce rational expressions before applying a rule, and isolate domain restrictions. Completing a square helps recognize an arctan or inverse-trig pattern.")
 ],["Differentiate x² cos(3x) and identify its antiderivative relationship.","Product rule: derivative = 2x cos(3x) − 3x² sin(3x). Therefore integrating this entire expression recovers x²cos(3x)+C."],"Do not apply l’Hôpital’s rule automatically: the quotient must first have a valid 0/0 or ∞/∞ indeterminate form.",[
 Q("Derivative of e^(3x²) at x=0?",0,"Chain rule.","6xe^(3x²) evaluated at 0 is 0."),
 Q("lim n→∞ sin(n)/n?",0,"The numerator is bounded.","Squeeze between −1/n and 1/n."),
 Q("Which function has derivative 2x cos(x²)?","sin(x²)","Think inner derivative.","Chain rule.",["sin(x²)","2sin x","cos(x²)","x²sin x"])
 ]),
L("1.2","Riemann sums","Construct an integral as the limit of signed rectangles.","riemann",[
 S("Partition an interval","Split [a,b] at a=x₀<⋯<xₙ=b. The width Δxᵢ=xᵢ−xᵢ₋₁; choose a sample point cᵢ inside each subinterval. The product f(cᵢ)Δxᵢ measures signed approximate accumulation.","R = Σᵢ f(cᵢ)Δxᵢ"),
 S("Limit definition","A bounded function is Riemann integrable if these sums approach the same L for arbitrary tagged partitions as their maximum width tends to zero. Continuous functions on closed bounded intervals are integrable. The integral is L; rectangles below the axis contribute negative area."),
 S("Equal-width sums","For n equal intervals, Δx=(b−a)/n and right endpoints are a+iΔx. Left endpoints use i−1. To evaluate an integral using sums, substitute and simplify finite sums before the limit.","Σi=n(n+1)/2; Σi²=n(n+1)(2n+1)/6"),
 S("Upper and lower comparisons","If f is increasing, left sums are lower and right sums upper (for a<b). More generally each subinterval's infimum and supremum give lower and upper sums. If the gap tends to zero the integral exists.")
 ],["Use right-endpoint sums to find ∫₀² x² dx.","Δx=2/n and xᵢ=2i/n. The sum is (8/n³) Σi² = (8/n³)n(n+1)(2n+1)/6. Let n→∞ to obtain 8/3."],"A Riemann sum is not itself the integral for finite n unless the function happens to make the chosen approximation exact.",[
 Q("Width of 8 equal subintervals on [1,5]?",0.5,"(b−a)/n.","4/8=.5."),
 Q("Left sum for f(x)=x over [0,2], n=2?",1,"Sample at x=0 and x=1, width 1.","0+1=1."),
 Q("Right sum for f(x)=x over [0,2], n=2?",3,"Sample at 1 and 2.","1+2=3."),
 Q("For increasing f, which is an overestimate?","Right sum","The rectangle height on a subinterval is largest at its right endpoint.","For increasing f, right endpoint values are upper bounds.",["Right sum","Left sum","Always midpoint","Neither"])
 ]),
L("1.3","Integral properties & average value","Work with signed area, bounds and average values.","riemann",[
 S("Properties","Integrals are linear: constants factor out, sums distribute. Adjacent intervals concatenate. Reversing limits changes the sign; equal limits give zero.","∫ₐᵇ (cf+dg)=c∫ₐᵇ f+d∫ₐᵇ g; ∫ᵦᵃ f=−∫ₐᵇ f"),
 S("Signed area versus geometric area","∫f distinguishes net signed change. Total area is ∫|f|, splitting at zeros before integrating. For a continuous function, minima and maxima on [a,b] bound the integral.","m(b−a)≤∫ₐᵇ f≤M(b−a)"),
 S("Average value theorem","For a<b, average value is the total accumulation divided by interval width. If f is continuous the intermediate value theorem implies some c where f(c) equals that average.","f_avg = (1/(b−a))∫ₐᵇ f"),
 S("Symmetry","On [−a,a] an odd integrable function has integral zero; an even function has twice its integral over [0,a]. This does not apply to arbitrary shifted intervals.")
 ],["Determine average velocity v(t)=3t² on [0,2].","∫₀² 3t² dt = [t³]₀²=8; dividing by elapsed time 2 gives average velocity 4."],"A negative integral can be valid; negative geometric area cannot.",[
 Q("If ∫₀³ f=5 and ∫₃⁴ f=−2, find ∫₀⁴ f.",3,"Add adjacent intervals.","5−2=3."),
 Q("If ∫₁⁴ f=12, average of f over [1,4]?",4,"Divide by interval length.","12/3=4."),
 Q("Integral of odd sin x on [−2,2]?",0,"Symmetry.","Equal signed regions cancel."),
 Q("For f≥2 on [1,4], lower bound for integral?",6,"Constant 2 over width 3.","2×3=6.")
 ]),
L("1.4","Fundamental theorem of calculus","Differentiate accumulation functions and evaluate definite integrals.","accum",[
 S("Accumulation function","For continuous f on an interval, define A(x)=∫ₐˣ f(t)dt. The difference quotient of A is the average of f on a shrinking interval, so continuity yields A′(x)=f(x)."),
 S("Changing bounds","Apply the chain rule to variable upper and lower limits. Write an integral from fixed reference c to the upper endpoint minus the same integral to the lower endpoint.","d/dx ∫ᵤ₍ₓ₎ᵛ₍ₓ₎ f(t)dt = f(v(x))v′(x) − f(u(x))u′(x)"),
 S("Evaluation theorem","If F′=f with f continuous, the accumulated change across [a,b] equals F(b)−F(a). This connects geometric accumulation to familiar antiderivatives.","∫ₐᵇ f(x)dx = F(b)−F(a)"),
 S("Antiderivatives","The indefinite integral is the family F(x)+C on a connected interval. Verify by differentiating. Standard patterns include ∫xᵖ dx=xᵖ⁺¹/(p+1)+C for p≠−1, ∫dx/x=ln|x|+C, ∫cos x dx=sin x+C.")
 ],["Find d/dx ∫ₓ²ˣ (1+t²)dt.","Upper contribution (1+4x²)·2; lower contribution (1+x²)·1. Difference is 1+7x²."],"A variable-bound integral needs the derivative of each bound; constants are not silently dropped from definite integrals.",[
 Q("∫₀³ 2x dx?",9,"Antiderivative x².","9−0=9."),
 Q("If A(x)=∫₀ˣ sin(t)dt, A′(π/2)?",1,"Apply FTC 1.","sin(π/2)=1."),
 Q("For A(x)=∫₁ˣ² t dt, A′(2)?",16,"f(x²)·2x.","2x³ at x=2 gives 16."),
 Q("∫₁⁴ 1 dx?",3,"Constant function.","4−1=3.")
 ]),
L("1.5","Change of variables","Reverse the chain rule and update integration bounds correctly.","substitution",[
 S("Substitution rule","If u=g(x), du=g′(x)dx. When integrand is F(g(x))g′(x), transform it to F(u)du. A missing constant can be introduced and factored out; a missing variable generally cannot.","∫ F(g(x))g′(x)dx = ∫ F(u)du"),
 S("Indefinite workflow","Choose inner function, find derivative, express every remaining x and dx using u, integrate, substitute back. Differentiate the result to confirm. Simplifying expressions may reveal the inner derivative."),
 S("Definite workflow","Transform limits to g(a),g(b); then do all calculations in u. If g decreases, the new bounds naturally reverse. Alternatively find an antiderivative and substitute original x bounds, but do not mix them."),
 S("Choosing an inner expression","Look for powers with an inner expression, denominators whose derivative is nearby, exponents, and trigonometric composites. ∫f′/f = ln|f|+C on intervals where f≠0.")
 ],["Evaluate ∫₀² 6x(x²+1)² dx.","Let u=x²+1; du=2x dx, so 6x dx=3du. Bounds are 1 and 5. Integral =3∫₁⁵ u²du=[u³]₁⁵=124."],"Do not evaluate a u-antiderivative at x-bounds.",[
 Q("Best substitution for ∫ x cos(x²) dx?","u=x²","The cosine's argument has derivative 2x.","du=2x dx, leaving ½cos u.",["u=x²","u=cos x","u=x","u=2"]),
 Q("∫₀¹ 4x(1+x²)dx?",3,"u=1+x²; bounds 1 and 2.","2∫₁²u du=3."),
 Q("For u=4−x on [0,3], which u-value replaces the original lower limit x=0 before reordering?",4,"Map original lower endpoint.","g(0)=4."),
 Q("∫₀² x/(1+x²) dx is which value?","½ ln 5","Use u=1+x².","½[ln u]₁⁵.",["½ ln 5","ln 2","ln 5","5/2"])
 ])
]},
{title:"Integration techniques",sub:"Choose the method, don't memorize blindly",lessons:[
L("2.1","Integration by parts","Derive and apply the product-rule integral identity.","by-parts",[
 S("Derivation","Integrating (uv)′=u′v+uv′ gives uv=∫u′v+∫uv′. Rearranging yields the parts formula. It replaces one integral with another; a good choice makes the new one easier.","∫u dv=uv−∫v du"),
 S("Choose u and dv","Prefer u whose derivative simplifies (log, inverse trig, polynomial), and dv you know how to integrate. A lone log can be treated as ln(x)·1. For definite integrals use the uv boundary term at both endpoints."),
 S("Repeat or solve for the integral","Polynomial times exp/trig reduces degree after each iteration. For exp times sine/cosine, two parts iterations can reproduce the original integral; solve the resulting algebraic equation."),
 S("Verify","Differentiate the result. LIATE is a heuristic, not a theorem. A different choice may work but create more difficult integrals.")
 ],["Find ∫ x e^(2x) dx.","Choose u=x, dv=e^(2x)dx. Then du=dx and v=e^(2x)/2. Result=(x/2)e^(2x)−(1/4)e^(2x)+C."],"When finding v, integrate dv rather than differentiate it.",[
 Q("For ∫ x ln x dx, best u?","ln x","Its derivative is 1/x.","Choose dv=x dx, v=x²/2.",["ln x","x","x ln x","1"]),
 Q("∫₀¹ x eˣ dx?",1,"Parts gives (x−1)eˣ.","At 1 gives 0; at 0 gives −1; difference 1."),
 Q("If dv=3x² dx, what is v?","x³","Antiderivative.","d(x³)/dx=3x².",["x³","6x","3x³","x²"]),
 Q("∫₁ᵉ ln x dx?",1,"Use parts u=ln x,dv=dx.","[x ln x−x]₁ᵉ=0−(−1)=1.")
 ]),
L("2.2","Trigonometric integrals","Use parity and identities to simplify powers of trigonometric functions.","trig",[
 S("Sine and cosine powers","For odd sine power, reserve one sin x dx and convert the remaining sin² powers to 1−cos²x; use u=cos x. For odd cosine power, reserve one cos x dx and use u=sin x."),
 S("Even powers","When both powers are even, reduce with half-angle identities. Product-to-sum identities can simplify sine and cosine at different frequencies.","sin²x=(1−cos 2x)/2; cos²x=(1+cos 2x)/2"),
 S("Tangent and secant","For tanᵐx secⁿx, n even and ≥2 suggests reserving sec²x dx for u=tan x. If m odd and n≥1, reserve sec x tan x dx for u=sec x; use tan²x=sec²x−1."),
 S("Special cases","∫sec x dx=ln|sec x+tan x|+C; differentiate to verify. If parity strategies do not fit, try identities or parts. Always respect domains.")
 ],["Evaluate ∫ sin³x cos x dx.","Because cos x dx accompanies sin x, u=sin x; integral ∫u³du=u⁴/4+C=sin⁴x/4+C."],"For u=cos x, du=−sin x dx; retain the negative sign.",[
 Q("∫₀^(π/2) sin x cos²x dx?",1/3,"u=cos x, du=−sin x dx.","[−cos³x/3]₀^(π/2)=1/3."),
 Q("∫₀^π sin²x dx equals?","π/2","Use half-angle.","Cosine oscillation integrates to zero.",["π/2","π","0","2"]),
 Q("To integrate tan³x sec²x, choose?","u=tan x","Derivative of tan is sec².","Integral becomes ∫u³du.",["u=tan x","u=cos x","u=x²","u=sin x"])
 ]),
L("2.3","Inverse-trig & trig substitution","Replace radicals using trig identities and return to the original variable.","trigsub",[
 S("Basic inverse trig","Recognize ∫dx/(a²+x²)=(1/a)arctan(x/a)+C for a>0, and ∫dx/√(a²−x²)=arcsin(x/a)+C for |x|<a."),
 S("Three substitution patterns","For a>0: √(a²−x²): set x=a sin θ. √(a²+x²): x=a tan θ. √(x²−a²): on x≥a use x=a sec θ; handle x≤−a separately or by symmetry. Pick a θ interval where needed trig signs are known."),
 S("Transform dx and radical","For x=a sin θ, dx=a cos θdθ and radical=a|cos θ|. On θ∈[−π/2,π/2], cos θ≥0. Use identity, simplify integral, and convert back using a triangle or inverse function."),
 S("Decide if simpler substitution works","A radical accompanied by x dx may simply need u=a²±x². Trig substitution is most valuable when the radical remains otherwise awkward.")
 ],["Evaluate ∫₀¹ dx/√(4−x²).","Set x=2sin θ, θ ranges 0→π/6. Radical=2cos θ and dx=2cos θdθ, so integral =∫₀^(π/6) dθ=π/6."],"Do not replace √(cos²θ) by cos θ without ensuring its sign.",[
 Q("Best trig substitution for √(9+x²)?","x=3tan θ","Use 1+tan²θ=sec²θ.","Radical becomes 3sec θ on the standard interval.",["x=3tan θ","x=3sin θ","x=3cos θ","x=3θ"]),
 Q("∫ dx/(1+x²) equals?","arctan x + C","Inverse-trig derivative.","Derivative of arctan is 1/(1+x²).",["arctan x + C","arcsin x + C","ln x + C","tan x + C"]),
 Q("x=5sin θ implies dx/dθ =?","5cos θ","Differentiate.","Chain rule.",["5cos θ","5tan θ","cos θ","sin θ"])
 ]),
L("2.4","Partial fraction decomposition","Integrate rational functions by reducing them to basic pieces.","partial",[
 S("Start with degree","If degree numerator ≥ degree denominator, perform polynomial division first. Then factor the proper rational denominator over the reals."),
 S("Forms of terms","For distinct linear factors use A/(x−r). Repeated (x−r)^m needs a term for every power from 1 to m. An irreducible quadratic q(x) requires (Ax+B)/q(x); if repeated, include each power."),
 S("Find coefficients","Multiply through by the full denominator and equate polynomial coefficients, or plug in carefully selected roots. For quadratic numerator split into a multiple of q′ and a constant, then complete square for arctan."),
 S("Integrate termwise","Linear reciprocal gives a log; higher reciprocal powers use power rule. The remaining constant over a completed square gives an arctan. Keep absolute values and C.")
 ],["Evaluate ∫ (3x+5)/[(x+1)(x+2)] dx.","A/(x+1)+B/(x+2) gives A+B=3, 2A+B=5. Thus A=2,B=1; integral 2ln|x+1|+ln|x+2|+C."],"You cannot omit smaller powers for repeated factors, even if a particular coefficient later turns out to be zero.",[
 Q("For denominator (x−1)², required form?","A/(x−1)+B/(x−1)²","Include both powers.","General proper numerator can be represented only with both.",["A/(x−1)+B/(x−1)²","A/(x−1)² only","A/(x−1)³","Ax+B"]),
 Q("For 1/[(x+1)(x+3)], coefficient A/(x+1)?",0.5,"Multiply by denominator; put x=−1.","1=2A."),
 Q("∫ dx/(x−2) equals?","ln|x−2| + C","Inner derivative 1.","Log derivative.",["ln|x−2| + C","1/(x−2)² + C","ln x + C","x ln x + C"])
 ]),
L("2.5","Integration strategy","Recognize the structure before committing to a calculation.","strategy",[
 S("First simplify","Expand or factor only when useful. Cancel safely, split sums, divide improper rational functions, and use identities. Then check a basic antiderivative before a specialized method."),
 S("Decision order","Composite plus derivative → substitution. Polynomial × log/exp/trig → parts. Proper rational function → partial fractions. Powers of trig → parity identities. Radical √(a²±x²) without matching derivative → trig substitution."),
 S("Sometimes combine methods","You may substitute first then use parts, or divide before partial fractions. For instance ∫x³e^(x²)dx with u=x² leads to ½∫u eᵘdu, now parts."),
 S("Non-elementary integrals","Some continuous functions have antiderivatives but no expression in elementary functions (e.g. e^(−x²)). Use definite-integral approximations or convergent power series instead.")
 ],["Plan and compute ∫ x³e^(x²)dx.","Let u=x²; x³dx=(u/2)du. Parts gives ∫u eᵘdu=(u−1)eᵘ+C. Return x: ½(x²−1)e^(x²)+C."],"A hard-looking formula does not prove a hard method is needed; check substitution and simplification first.",[
 Q("Best first step for ∫ x/(x²+4) dx?","Substitution","Numerator matches the inner derivative.","u=x²+4, du=2x dx.",["Substitution","Parts","Trig substitution","Numerical only"]),
 Q("Best first step for ∫x²/(x−1)dx?","Polynomial division","Degree numerator exceeds denominator.","x²/(x−1)=x+1+1/(x−1).",["Polynomial division","Trigonometric parity","Ratio test","Euler method"]),
 Q("Which is usually handled by parts?","∫ln x dx","Write ln x·1.","Differentiating log simplifies it.",["∫ln x dx","∫2x e^(x²)dx","∫1/(1+x²)dx","∫sin x dx"])
 ])
]}
];
window.UNITS.push(
{title:"Approximations & improper integrals",sub:"When exact evaluation is unavailable",lessons:[
L("3.1","Numerical quadrature","Compare midpoint, trapezoid and Simpson approximations.","quadrature",[
 S("Grid","On [a,b], choose n equal intervals, h=(b−a)/n. Midpoint uses one midpoint per interval. Trapezoid uses endpoint averages; with n intervals, interior nodes are shared.","Mₙ=hΣf(a+(i−½)h); Tₙ=h[(f(a)+f(b))/2+Σ interior f]"),
 S("Simpson’s rule","Use an even n. Replace pairs of subintervals by a quadratic through three nodes. Weights alternate 4 and 2 between endpoint weights 1.","Sₙ=(h/3)[f₀+4f₁+2f₂+⋯+4fₙ₋₁+fₙ]"),
 S("Error bounds","For f twice continuously differentiable and |f″|≤K₂: |E_M|≤K₂(b−a)³/(24n²); |E_T|≤K₂(b−a)³/(12n²). For f four times continuously differentiable, |f⁽⁴⁾|≤K₄ gives |E_S|≤K₄(b−a)⁵/(180n⁴), n even."),
 S("Concavity","For convex f, trapezoids overestimate while midpoint underestimates (concave reverses). Bounds guarantee accuracy; observed error can be much smaller.")
 ],["Approximate ∫₀² x² dx with n=2 for all three methods.","M₂=(.5²+1.5²)=2.5. T₂=(0/2+1+4/2)=3. Simpson (1/3)(0+4·1+4)=8/3, exact for this quadratic."],"Simpson requires even n; its fourth-derivative bound cannot be used if the fourth derivative is unbounded or undefined.",[
 Q("Trapezoid n=1 for f=x² on [0,2]?",4,"Width 2 times endpoint mean.","2×(0+4)/2=4."),
 Q("Simpson n=2 for x³ on [0,2]?",4,"Weights 1,4,1; h=1.","(0+4+8)/3=4."),
 Q("Double n in midpoint bound: error bound factor?",.25,"Bound scales n⁻².","(1/2)²=1/4."),
 Q("For convex f, trapezoid is generally?","Overestimate","Chord is above graph.","Its area exceeds integral.",["Overestimate","Underestimate","Always exact"])
 ]),
L("3.2","Improper integrals: infinite endpoints","Define convergence with a finite-limit process.","improper",[
 S("Improper means limit","If the interval is unbounded, integrate over finite intervals then take limit(s). A finite real result means convergence. A divergent integral may go to ±∞ or fail to have a limit.","∫ₐ^∞ f = limᵦ→∞ ∫ₐᵇ f"),
 S("Power benchmark","For a=1 and p≠1, ∫₁ᵇ x⁻ᵖ dx=(b¹⁻ᵖ−1)/(1−p). If p>1, b¹⁻ᵖ→0 so integral=1/(p−1); p<1 diverges. For p=1 integral ln b diverges."),
 S("Both endpoints infinite","Split at any finite point c. Both ∫₋∞ᶜ and ∫ᶜ∞ must converge independently. A symmetric cutoff can conceal divergent cancellation and is not ordinary convergence."),
 S("Positive comparison","If 0≤f≤g eventually and ∫g converges, then ∫f converges. If ∫f diverges and f≤g, then ∫g diverges. For positive functions with finite nonzero limiting ratio, convergence is equivalent.")
 ],["Evaluate ∫₁^∞ x⁻³ dx.","Finite integral is [−1/(2x²)]₁ᵇ=1/2−1/(2b²); limit as b→∞ is 1/2."],"∞ is not a real endpoint to substitute into an antiderivative: write the limit.",[
 Q("∫₁^∞ x⁻² dx?",1,"p=2 >1.","1/(2−1)=1."),
 Q("Does ∫₁^∞ 1/x dx converge?","No","p=1 is the logarithm case.","ln b→∞.",["Yes","No"]),
 Q("∫₀^∞ e^(−2x)dx?",.5,"Antiderivative −½e^(−2x).","Limit zero at infinity; subtract −½."),
 Q("For f≥0, f≤1/x² when x≥1, what is ∫₁∞ f if continuous?","Convergent","Compare to p=2.","Bounded by a finite integral.",["Convergent","Divergent","Always 1"])
 ]),
L("3.3","Improper integrals: singularities","Identify and split singular points, checking each limit separately.","singularity",[
 S("Finite interval, unbounded integrand","If f becomes infinite near a or b, define a one-sided improper limit. A singularity at interior c needs two independent limits."),
 S("Power benchmark near zero","For ∫₀¹ x⁻ᵖ dx, convergence requires p<1, the opposite threshold from infinity. The value is 1/(1−p) when p<1. p=1 diverges logarithmically."),
 S("Multiple sources of impropriety","Break an integral at each singularity and at a convenient finite point separating an infinite endpoint. Convergence requires every resulting limit to be finite. Do not cancel +∞ and −∞."),
 S("Absolute convergence enrichment","If ∫|f| is finite, then ∫f converges. A conditionally convergent example needs cancellation that survives the actual one-sided limit, not just a symmetric principal value.")
 ],["Evaluate ∫₀⁴ 1/√x dx.","lim ε→0⁺ [2√x]ε⁴ = 4−lim 2√ε=4."],"Even if an antiderivative seems finite across a discontinuity, FTC requires appropriate intervals and one-sided limits.",[
 Q("∫₀¹ x^(−1/3) dx?",1.5,"p=1/3.","1/(1−1/3)=3/2."),
 Q("Does ∫₋₁¹ 1/x dx converge ordinarily?","No","Each side diverges; cannot cancel.","Symmetric principal value is 0 but improper integral diverges.",["Yes","No"]),
 Q("Does ∫₀¹ x⁻² dx converge?","No","p=2>1 near zero.","The positive integral grows without bound.",["Yes","No"])
 ])
]},
{title:"Applications of integration",sub:"Translate geometry and physical quantities into sums",lessons:[
L("4.1","Areas and intersections","Compute total area between graphs, with correct splitting or variable.","area",[
 S("Vertical strips","If f(x)≥g(x) on [a,b], a thin strip has height f−g and width dx. Integrate upper minus lower. For intersecting curves, split wherever their order changes.","A=∫ₐᵇ |f(x)−g(x)|dx"),
 S("Horizontal strips","Solve x as a function of y when this produces a simpler single region. Integrate right boundary minus left boundary relative to dy."),
 S("Workflow","Find intersection points; sketch region; choose strip orientation; split as necessary; confirm units and nonnegative answer. Use symmetry only where proven."),
 S("Signed versus absolute","Integral of difference may be zero if positive and negative pieces cancel. Area cannot be zero unless the curves agree almost everywhere.")
 ],["Find area enclosed by y=x and y=x².","Intersections x=0 and 1. On [0,1], x≥x². A=[x²/2−x³/3]₀¹=1/6."],"Always check which graph is above AFTER finding intersections.",[
 Q("Area between y=2x and y=x² on [0,2]?",4/3,"2x≥x² there.","[x²−x³/3]₀²=4/3."),
 Q("Area between y=x and x-axis on [−1,1]?",1,"Use |x|.","Two triangles each ½."),
 Q("Area between y=3 and y=1 on [2,5]?",6,"Rectangle height 2 width 3.","(3−1)(5−2)=6.")
 ]),
L("4.2","Volumes: disks, washers, and shells","Build volume integrals with the correct radius or shell height.","volume",[
 S("Slice method","A solid with cross-sectional area A(x) perpendicular to x has volume ∫A(x)dx. Disk/washer cross-sections arise from rotating a region perpendicular to the axis."),
 S("Disk and washer","Rotation around x-axis: radius is distance from axis, not necessarily y. If an inner hole exists, subtract its disk area. Around y=k, use distances |y−k| and handle slices crossing the rotation line.","V=π∫(R²−r²)dx"),
 S("Cylindrical shells","A strip parallel to the rotation axis becomes a thin shell. Shell volume≈2π·radius·height·thickness. Around y-axis with x≥0, radius=x and height=top−bottom.","V=2π∫radius·height dx"),
 S("Method choice","Draw one strip and rotate, then determine if it produces a washer or a shell. Use whichever gives simpler bounds; if rotating about an axis inside the region, ensure shell radii do not double-count overlapping shells.")
 ],["Rotate the region under y=x over [0,2] about the x-axis.","Radius x, no hole. Volume=π∫₀² x²dx=8π/3."],"Washer area is π(R²−r²), not π(R−r)².",[
 Q("Rotate y=2 over [0,3] about x-axis. Volume divided by π?",12,"Cylinder disk area 4π.","4×3=12."),
 Q("Washer with R=5,r=3. Area divided by π?",16,"Subtract squares.","25−9=16."),
 Q("Shells around y-axis, height=1, from x=0 to 2. Volume divided by π?",4,"2∫₀² x dx.","2·2=4."),
 Q("Disk volume is expressed using?","Cross-sectional area","Integrate area with respect to length.","Units are length cubed.",["Cross-sectional area","Only circumference","Only arc length"])
 ]),
L("4.3","Arc length, surface area & work","Represent a curved path or variable force with an integral.","arc",[
 S("Arc length","Approximate a smooth graph by straight chords. A chord has length √(Δx²+Δy²); in the fine-partition limit, ds=√(1+(f′(x))²)dx.","L=∫ₐᵇ √(1+(f′)²)dx"),
 S("Surface of revolution enrichment","Rotate tiny arc ds around an axis. A narrow band has area approximately circumference times arc length; when y=f(x)≥0 about x-axis:","S=2π∫ₐᵇ f(x)√(1+(f′(x))²)dx"),
 S("Work and mass","For force F(x) along a path, signed work W=∫F(x)dx. A rod with linear density ρ has mass M=∫ρdx and center of mass x̄=(∫xρ dx)/M when M>0."),
 S("Interpret units","Integrals of distance dx times area yield volume; dx times force yields work. Arc length is always ≥ horizontal distance and independent of vertical translation.")
 ],["Find length of y=3x+2 on [1,5].","f′=3, so ds=√10dx. Length=4√10. Check using the Pythagorean theorem: horizontal 4, vertical 12, hypotenuse √160."],"Do not integrate √(1+f(x)²): arc length needs the derivative.",[
 Q("Length of horizontal segment y=5, x from 2 to 9?",7,"f′=0.","Integral of 1 over width 7."),
 Q("Length of y=x over [0,1]?",Math.SQRT2,"Slope 1.","√(1+1)×1=√2."),
 Q("Force F(x)=4x. Work from x=0 to 3?",18,"Integrate force.","[2x²]₀³=18."),
 Q("Rod from 0 to 6 with constant density, center of mass?",3,"Symmetry.","Midpoint=3.")
 ])
]},
{title:"Differential equations",sub:"Recover a function from its law of change",lessons:[
L("5.1","Differential equations and slope fields","Interpret order, solution families, initial conditions, and phase lines.","ode",[
 S("What is a differential equation?","It relates an unknown function y(x) to its derivatives. Order is highest derivative present; a first-order equation can often be written y′=F(x,y). A solution satisfies the equation throughout an interval."),
 S("General vs particular","A first-order solution family typically contains one constant. An initial value y(x₀)=y₀ can identify a particular solution. Check existence intervals and denominators; uniqueness requires hypotheses, e.g. continuous F and ∂F/∂y near initial point."),
 S("Slope field","At each (x,y), draw a short segment with slope F(x,y). A genuine solution is tangent to the field. For autonomous y′=f(y), zeros of f are equilibria. Signs indicate whether y rises or falls."),
 S("Euler approximation","Start at (x₀,y₀), step h: xₙ₊₁=xₙ+h, yₙ₊₁=yₙ+hF(xₙ,yₙ). Smaller h often improves accuracy for smooth problems on fixed intervals; numerical approximation does not certify exact solution.")
 ],["For y′=y−2, y(0)=3, use two Euler steps h=.5.","At x=0, slope 1, y₁=3+.5=3.5. At .5 slope 1.5, y₂=3.5+.75=4.25. Actual solution y=2+eˣ, so at 1≈4.718."],"A slope field segment is a local tangent, not a complete solution curve.",[
 Q("Order of y″+xy′=4?",2,"Highest derivative y″.","Second order."),
 Q("For y′=y−4, equilibrium value?",4,"Set derivative zero.","y=4 constant."),
 Q("Euler: y′=2y, y₀=3, h=.1. y₁?",3.6,"Current slope 6.","3+.1×6=3.6."),
 Q("y′=x+y at (2,3), slope?",5,"Add coordinates.","2+3=5.")
 ]),
L("5.2","Separable differential equations","Separate variables and preserve equilibrium solutions.","ode",[
 S("Separable form","If y′=g(x)h(y), and h(y)≠0, divide to obtain dy/h(y)=g(x)dx; integrate both sides. Solve the implicit relation for y if possible."),
 S("Equilibria","Before dividing by h(y), check roots h(y)=0, since constant solutions may otherwise be discarded. Individual nonconstant solutions live on intervals where division is valid."),
 S("Initial conditions","Use initial data to determine integration constants and branch. If exponentiating from ln|y|=G(x)+C, write y=Ceᴳ⁽ˣ⁾ allowing signed C; separately include y≡0."),
 S("Verify and domain","Differentiate implicit or explicit solution; substitute into original ODE and check initial value. A solution may blow up at finite time, so interval matters.")
 ],["Solve y′=xy, y(0)=3.","For y≠0, dy/y=x dx. ln|y|=x²/2+C ⇒ y=Ae^(x²/2). Initial value A=3. Thus y=3e^(x²/2), valid all real x. Equilibrium 0 does not satisfy y(0)=3."],"Dividing by y silently excludes y=0; check it explicitly before dividing.",[
 Q("For y′=3y, y(0)=2, y(1) equals?","2e³","Growth law.","ln|y|=3x+C.",["2e³","3e²","6","5"]),
 Q("Equilibrium of y′=x(y−5)?",5,"Set y−5=0.","y=5."),
 Q("For y′=2x independent of y and y(1)=4, y(2)?",7,"Integrate 2x.","y=x²+3; y(2)=7.")
 ]),
L("5.3","First-order linear equations","Derive and use integrating factors for y′+p(x)y=q(x).","linear-ode",[
 S("Normalize first","Divide by the coefficient of y′, only on intervals where it is nonzero. Standard first-order linear form y′+p(x)y=q(x) contains no products of y with itself and no nonlinear functions of y."),
 S("Integrating factor","Multiply by μ(x)=exp(∫p(x)dx). Since μ′=pμ, the left becomes (μy)′. Integrate: μy=∫μq dx+C, so divide by μ."),
 S("Use initial data","Integrating factors are nonzero on their domain. A constant multiplicative factor cancels, and one integration constant is enough. Verify by substitution."),
 S("Special cases","When q=0, solution y=Ce^(−∫p). If both p and q are constants and p≠0, equilibrium q/p and y=q/p+Ce^(−px).")
 ],["Solve y′+2y=6, y(0)=1.","μ=e²ˣ. (e²ˣy)′=6e²ˣ. Integrate: e²ˣy=3e²ˣ+C. y=3+Ce⁻²ˣ, C=−2 from y(0)=1."],"The integrating factor uses +∫p; the solution's homogeneous exponent uses −∫p.",[
 Q("Integrating factor for y′+4y=x?","e^(4x)","Integrate coefficient p=4.","μ=e^(4x).",["e^(4x)","e^(−4x)","4x","x"]),
 Q("Equilibrium solution y′+5y=10?",2,"Constant derivative zero.","5y=10."),
 Q("For y′+y=0, y(0)=4, y(ln 2)?",2,"y=4e⁻ˣ.","4/2=2.")
 ]),
L("5.4","Growth, decay, cooling, logistic models","Build equations from modeling assumptions and read their parameters.","models",[
 S("Exponential growth and decay","If rate is proportional to amount, y′=ky → y=y₀eᵏᵗ. k>0 grows, k<0 decays. Doubling time ln2/k when k>0; half-life ln2/|k| when k<0."),
 S("Newton cooling","If temperature difference drives rate, T′=−k(T−A), ambient A fixed and k>0. Shift z=T−A to get T=A+(T₀−A)e⁻ᵏᵗ. Temperature approaches A from above or below."),
 S("Logistic growth","If limited by carrying capacity K>0: P′=rP(1−P/K), r>0. Equilibria 0,K. For 0<P₀<K, solution rises toward K and fastest rate occurs at P=K/2.","P(t)=K/[1+(K/P₀−1)e⁻ʳᵗ]"),
 S("Modeling workflow","Choose variable, units, sign and equation from wording. Solve, fit parameter with data, test initial value and qualitative behavior. Extrapolation assumes constant model parameters."),
 S("Mixing enrichment","For well-mixed tank, amount of solute derivative=rate in−rate out. Outflow concentration is amount / current volume. This often leads to a first-order linear ODE.")
 ],["A 100°C object cools in a 20°C room. After 4 min it is 60°C. Find T(8).","Excess starts 80 and falls to 40 in 4 minutes, so half-life is 4. After 8 minutes excess=20; temperature=40°C."],"Cooling approaches ambient, not zero; using raw temperature as the exponential variable is wrong.",[
 Q("A population doubles every 3 years. After 9 years, multiplier?",8,"Three doubling intervals.","2³=8."),
 Q("Half-life=5h; initial 80. Amount after 15h?",10,"Three half-lives.","80/8=10."),
 Q("Logistic K=200; P of maximum growth?",100,"Maximize rP(1−P/K).","Quadratic vertex K/2."),
 Q("Initial T=70, ambient=20. Half excess after 1 min: T?",45,"Excess 50 becomes 25.","20+25=45.")
 ])
]}
);
window.UNITS.push(
{title:"Sequences & infinite series",sub:"Prove convergence; estimate the remainder",lessons:[
L("6.1","Sequences, limits and monotone convergence","Separate the behavior of terms from the behavior of sums.","sequences",[
 S("A sequence","A sequence aₙ is a function defined on integers, often n≥1. It converges to L if for every ε>0, there exists N such that n≥N ⇒ |aₙ−L|<ε. Otherwise it diverges. Subsequence limits must agree if the sequence converges."),
 S("Algebra and squeeze","Use limit laws only when the relevant limits exist (division requires nonzero denominator). For rational expressions in n, divide by highest power. |sin n|/n≤1/n implies sin n/n→0."),
 S("Monotone convergence","A bounded increasing sequence converges to its supremum; bounded decreasing converges to infimum. Bounded alone does not guarantee convergence: (−1)ⁿ alternates."),
 S("Recursive sequences","Show boundedness and monotonicity first (often by induction). Then assume the limit exists and take limits in recurrence if the function is continuous. The resulting equation gives possible limits, not a convergence proof.")
 ],["a₁=1, aₙ₊₁=(aₙ+2)/2. Find limit and justify existence.","If 1≤aₙ≤2, then 1≤aₙ₊₁≤2 and aₙ₊₁−aₙ=(2−aₙ)/2≥0. By induction bounded increasing, so convergent. L=(L+2)/2 implies L=2."],"Solving L=f(L) cannot by itself prove convergence.",[
 Q("lim (3n²+1)/(2n²−n)?",1.5,"Divide by n².","Leading ratio 3/2."),
 Q("lim (−1)ⁿ/n?",0,"Squeeze using ±1/n.","Limit 0."),
 Q("Bounded increasing sequence must?","Converge","Monotone convergence theorem.","Bounded monotone sequences converge.",["Converge","Diverge","Equal 0","Be constant"]),
 Q("Does (−1)ⁿ converge?","No","Even and odd subsequences differ.","Subsequence limits 1 and −1.",["Yes","No"])
 ]),
L("6.2","Infinite series, geometric and telescoping","Compute special sums and reject invalid convergence arguments.","series",[
 S("Partial sums","Σₙ₌₁∞ aₙ means limₙ→∞ Sₙ where Sₙ=Σₖ₌₁ⁿ aₖ. It converges only if partial sums approach a finite value. Finite changes to terms do not alter convergence, though they change the sum."),
 S("Necessary term condition","If Sₙ→S, then aₙ=Sₙ−Sₙ₋₁→0. Thus if aₙ fails to approach zero, the series diverges. The converse is false (harmonic series)."),
 S("Geometric series","Finite sum starting at n=0 is a(1−rᴺ⁺¹)/(1−r) for r≠1. For a≠0, infinite series converges iff |r|<1; value a/(1−r). Tail after N terms starting at n=0 is arᴺ/(1−r)."),
 S("Telescoping","Write term as bₙ−bₙ₊₁. Partial sum b₁−bₙ₊₁ reveals cancellation and limit. Partial fractions often produce this form.")
 ],["Find Σₙ₌₁∞ 1/[n(n+2)].","Write ½(1/n−1/(n+2)). S_N=½(1+½−1/(N+1)−1/(N+2)). Limit=3/4."],"A sequence tending to zero is necessary but insufficient for its infinite sum to converge.",[
 Q("Σₙ₌₀∞ (1/4)ⁿ?",4/3,"Geometric a=1,r=.25.","1/(1−.25)=4/3."),
 Q("Σₙ₌₁∞ (1/2)ⁿ?",1,"First term .5.",".5/(1−.5)=1."),
 Q("If aₙ→3, Σaₙ is?","Divergent","Terms fail the zero condition.","Term test.",["Divergent","Convergent","Inconclusive"]),
 Q("Σₙ₌₁∞ [1/n−1/(n+1)]?",1,"Cancellation leaves 1−1/(N+1).","Limit 1.")
 ]),
L("6.3","p-series and integral test","Match a positive decreasing series to an improper integral.","series",[
 S("Positive terms","Partial sums of nonnegative terms increase. Convergence is equivalent to their being bounded above. An unbounded sequence of sums diverges to +∞."),
 S("Integral test","If aₙ=f(n) with f eventually positive, continuous and decreasing, then Σaₙ and ∫f(x)dx either both converge or both diverge. Use rectangles to compare integral and partial sums; this does not say they have equal values."),
 S("p-series","Σ1/nᵖ converges iff p>1, derived from the improper integral of x⁻ᵖ. p=1 harmonic diverges though terms vanish."),
 S("Remainder estimates","For a positive decreasing function with convergent integral, the exact tail R_N=Σₙ₌N+1∞ f(n) lies between ∫N+1∞ f and ∫N∞ f. Choose N from upper bound to meet tolerance.")
 ],["Bound tail after 10 terms of Σ1/n².","∫₁₁∞ x⁻² dx=1/11≤R₁₀≤∫₁₀∞ x⁻²dx=1/10. So 0.0909≤tail≤0.1."],"Do not use integral test without eventual positivity, continuity and monotone decrease.",[
 Q("Does Σ1/n^1.01 converge?","Yes","p barely exceeds 1.","p-series test.",["Yes","No"]),
 Q("Does Σ1/√n converge?","No","p=1/2.","p≤1 diverges.",["Yes","No"]),
 Q("Upper bound for tail of Σ1/n² after 50 terms?",.02,"∫₅₀∞x⁻²dx.","1/50=.02."),
 Q("Upper bound after N terms for Σ1/n³?", "1/(2N²)","Integrate x⁻³.","Integral N→∞ gives 1/(2N²).",["1/(2N²)","1/N","1/N³","2N²"])
 ]),
L("6.4","Comparison and limit comparison","Recognize asymptotic domination for positive series.","comparison",[
 S("Direct comparison","For 0≤aₙ≤bₙ eventually: if Σbₙ converges, Σaₙ converges; if Σaₙ diverges, Σbₙ diverges. The reverse implications are invalid."),
 S("Limit comparison","For positive terms, if lim aₙ/bₙ=L with 0<L<∞, the two series behave alike. Finite nonzero ratio means each sequence bounds the other up to a positive constant eventually."),
 S("Choosing benchmark","Rational powers often behave like highest-degree terms. E.g. (4n+1)/(n³+2) behaves like 4/n²; compare to a p-series. Exponential decay often compares to geometric."),
 S("One-sided limits","If aₙ/bₙ→0 and Σbₙ converges then Σaₙ converges. If ratio→∞ and Σbₙ diverges then Σaₙ diverges. Other combinations need another argument.")
 ],["Determine whether Σ(2n+3)/(n³+1) converges.","Compare bₙ=1/n². Ratio n²(2n+3)/(n³+1)→2. Since p=2 converges, limit comparison shows convergence."],"Being smaller than a divergent series does not establish convergence or divergence.",[
 Q("Σ n/(n²+4) behaves like which?","1/n","Dominant powers n/n².","Limit ratio tends to 1.",["1/n","1/n²","n","1/n³"]),
 Q("If 0≤aₙ≤1/n², then Σaₙ?","Converges","Larger benchmark converges.","Direct comparison.",["Converges","Diverges","Inconclusive"]),
 Q("If 0≤aₙ≤1/n, then Σaₙ?","Inconclusive","Upper bound diverges.","Could be 1/n or 1/n².",["Converges","Diverges","Inconclusive"])
 ]),
L("6.5","Alternating, absolute and conditional convergence","Use alternating cancellation and classify signs correctly.","series",[
 S("Alternating series test","For Σ(−1)ⁿbₙ (or opposite sign), if bₙ≥0 eventually decreases and tends to zero, the series converges. Even and odd partial sums approach the same value from opposite sides."),
 S("Error estimate","Under these alternating conditions, |S−S_N|≤b_N+1. The sign of the error matches the first omitted nonzero term. This powerful bound avoids computing S."),
 S("Absolute vs conditional","If Σ|aₙ| converges, Σaₙ converges absolutely. If Σaₙ converges but Σ|aₙ| diverges, convergence is conditional. The alternating harmonic series is conditional, because harmonic magnitudes diverge."),
 S("Rearrangements enrichment","Absolute convergence permits rearrangement without changing the sum; a conditionally convergent real series can change sum or convergence under rearrangement. Do not reorder terms freely.")
 ],["Classify Σₙ₌₁∞ (−1)ⁿ⁺¹/√n and estimate tail after 99 terms.","bₙ=1/√n decreases to zero → alternating convergence. Magnitudes form p=.5 divergent series → conditional. Tail magnitude ≤1/√100=.1."],"Alternating sign alone is not sufficient; magnitudes must tend to zero, and decrease is needed for this test.",[
 Q("Σ(−1)ⁿ/n² is?","Absolutely convergent","Check magnitudes first.","p=2.",["Absolutely convergent","Conditionally convergent","Divergent"]),
 Q("Σ(−1)ⁿ/n is?","Conditionally convergent","Alternating test; harmonic magnitudes.","Convergent but not absolute.",["Absolutely convergent","Conditionally convergent","Divergent"]),
 Q("Tail bound for alternating 1/n after N=19?",.05,"First omitted magnitude.","1/20=.05."),
 Q("Does Σ(−1)ⁿ·2 converge?","No","Terms do not go to zero.","Term test.",["Yes","No"])
 ]),
L("6.6","Ratio and root tests","Handle factorials, exponentials, and nth powers.","ratio",[
 S("Ratio test","Compute L=lim|aₙ₊₁/aₙ| (assuming eventually nonzero). If L<1, absolute convergence; if L>1 or L=∞, divergence; if L=1, inconclusive. Intuition: successive magnitude ratios eventually bounded by r<1 imply geometric domination."),
 S("Root test","Compute L=lim |aₙ|^(1/n). Same decisions: <1 absolute convergence, >1 divergence, equal 1 inconclusive. Useful when term has nth power."),
 S("Factorial simplification","(n+1)!=(n+1)n!, so ratio often cancels most factors. n! beats a fixed exponential. For geometric-like terms roots remove exponent n."),
 S("Decision strategy","First term test. Recognize geometric/telescoping or p-series. For positive rational terms compare. Factorials/exponentials use ratio; whole expression raised to n use root; alternating check absolute then alternating. A test that returns inconclusive is not a verdict.")
 ],["Determine convergence of Σ 3ⁿ/n!.","Ratio = [3ⁿ⁺¹/(n+1)!]/[3ⁿ/n!]=3/(n+1)→0<1. Absolutely converges."],"Ratio test at L=1 cannot distinguish harmonic divergence from 1/n² convergence.",[
 Q("Ratio limit L=.8 implies?","Absolute convergence","L<1.","Geometric bound.",["Absolute convergence","Divergence","Inconclusive"]),
 Q("Root limit L=1 implies?","Inconclusive","Borderline.","Use another test.",["Absolute convergence","Divergence","Inconclusive"]),
 Q("Σ (n/(2n+1))ⁿ has root limit?",.5,"Nth root removes exponent.","n/(2n+1)→.5."),
 Q("For Σ n!/4ⁿ, ratio limit is?","Infinity","Ratio=(n+1)/4.","Unbounded; diverges.",["Infinity","1","0","1/4"])
 ])
]},
{title:"Power series & Taylor theory",sub:"Use local polynomial models with rigorous error",lessons:[
L("7.1","Power series and radius of convergence","Find interval of convergence, including endpoints.","power",[
 S("Definition","A power series centered at a is Σₙ₌₀∞ cₙ(x−a)ⁿ. There is a radius R: converges absolutely for |x−a|<R and diverges for |x−a|>R. Endpoints require independent analysis."),
 S("Ratio or root","Apply ratio/root test to whole term, including (x−a)ⁿ. Solve strict inequality L<1. If d=lim |cₙ₊₁/cₙ| exists (with eventually nonzero coefficients), R=1/d with usual 0 and ∞ conventions."),
 S("Endpoint checklist","When 0<R<∞, substitute x=a−R and x=a+R into original series, not the ratio expression. Determine convergence separately. Interval brackets depend on those outcomes."),
 S("Special radii","Σn!(x−a)ⁿ converges only at a (R=0). Σ(x−a)ⁿ/n! has R=∞. Polynomials are finite series that converge for all x.")
 ],["Find interval for Σₙ₌₁∞ (x−2)ⁿ/(n·3ⁿ).","Ratio limit |x−2|/3; absolute inside −1<x<5. At x=−1 becomes (−1)ⁿ/n, convergent conditionally. At x=5 becomes 1/n, divergent. Interval [−1,5)." ],"Radius is a distance from center, not the right endpoint of the interval.",[
 Q("Center 4, R=2. Right endpoint?",6,"a+R.","4+2=6."),
 Q("Σxⁿ/5ⁿ radius?",5,"Geometric ratio x/5.","|x|<5."),
 Q("Σxⁿ/n! radius?","Infinity","Ratio |x|/(n+1)→0.","All real x.",["0","1","Infinity","5"]),
 Q("At power series endpoint, ratio test gives 1. Next?","Test substituted series","Endpoint's ordinary series may behave differently.","Analyze each endpoint.",["Test substituted series","Always include","Always exclude"])
 ]),
L("7.2","Algebra, differentiation and integration of power series","Generate functions and exact expressions from known series.","power",[
 S("Geometric generator","For |x|<1, 1/(1−x)=Σxⁿ. Substitute expressions, multiply by factors, or combine convergent series within common intervals."),
 S("Termwise derivative","A power series differentiates termwise inside its open convergence interval. Radius stays the same, but endpoints may change. Derivative of cₙ(x−a)ⁿ is ncₙ(x−a)ⁿ⁻¹."),
 S("Termwise integral","Integrate termwise within radius; for antiderivative add C. A convenient definite integral from center implicitly fixes C. Recheck endpoints after transformation."),
 S("Build common series","Integrate 1/(1+x)=Σ(−x)ⁿ from 0 to x to obtain ln(1+x)=Σₙ₌₁∞ (−1)ⁿ⁺¹xⁿ/n for |x|<1. Integrate 1/(1+x²) similarly for arctan x; endpoint convergence can be justified separately.")
 ],["Find a power series for 1/(1−x)².","Differentiate geometric series: derivative of left is 1/(1−x)²; right Σₙ₌₁∞ nxⁿ⁻¹ = Σₖ₌₀∞(k+1)xᵏ. Radius 1."],"Termwise differentiation at an endpoint is not guaranteed just because the original series converges there.",[
 Q("Coefficient of x³ in 1/(1−x)²?",4,"General coefficient k+1.","4."),
 Q("Coefficient of x² in ln(1+x)?",-.5,"Alternate /n.","−1/2."),
 Q("Radius of derivative of a power series of radius 3?",3,"Same open radius.","Endpoints may change."),
 Q("Which series is arctan x for |x|<1?","x−x³/3+x⁵/5−⋯","Integrate geometric with substitution −x².","Termwise integration.",["x−x³/3+x⁵/5−⋯","x+x²+x³+⋯","1−x²+x⁴−⋯","x−x²/2+x³/3−⋯"])
 ]),
L("7.3","Taylor polynomials and Big-O","Match derivatives at a center and describe the error order.","taylor",[
 S("Approximation goal","A Taylor polynomial P_N matches f and its derivatives through order N at x=a, giving the unique degree≤N polynomial with that property. Expand in powers of h=x−a.","P_N(x)=Σₖ₌₀ᴺ f⁽ᵏ⁾(a)(x−a)ᵏ/k!"),
 S("Maclaurin center","Maclaurin means a=0. eˣ has coefficients 1/k!. sin and cos alternate using odd/even factorial powers. At a nonzero center use derivatives evaluated at a, not at 0."),
 S("Big-O precision","g(x)=O((x−a)ᵏ) as x→a if there exist C,δ>0 such that |g(x)|≤C|x−a|ᵏ for 0<|x−a|<δ. It says a rate of decay bound, not equality. If f has bounded derivative N+1 nearby, Taylor error is O(hᴺ⁺¹)."),
 S("Algebra with O","For h→0, O(hᵖ)+O(hᑫ)=O(h^min(p,q)); O(hᵖ)·O(hᑫ)=O(hᵖ⁺ᑫ). For sin h=h−h³/6+O(h⁵), dividing by h (h≠0) gives 1−h²/6+O(h⁴)."),
 S("Limit applications","Subtract expansions to identify the lowest surviving power, then divide. This avoids repeated l’Hôpital and reveals the convergence rate.")
 ],["Compute limₓ→₀ (eˣ−1−x)/x².","Use eˣ=1+x+x²/2+O(x³). Numerator=x²/2+O(x³). Divide by x² to get 1/2+O(x), limit 1/2."],"Big-O is a bound class; O(x²) is not one specific numerical function.",[
 Q("Coefficient of x² in Maclaurin polynomial of eˣ?",.5,"Second derivative at zero 1, divide by 2!.","1/2."),
 Q("Coefficient of x³ in sin x?",-1/6,"Third derivative at zero −1, divide by 3!.","−1/6."),
 Q("lim (cos x−1)/x² as x→0?",-.5,"cos x=1−x²/2+O(x⁴).","−1/2."),
 Q("Which is the sharpest guaranteed order for O(h²)O(h³) among these as h→0?","O(h⁵)","Multiply bounds.","Orders add.",["O(h⁵)","O(h²)","O(h³)","O(h⁶)"])
 ]),
L("7.4","Taylor’s theorem and remainder","Prove an approximation meets a numerical error tolerance.","taylor",[
 S("Lagrange remainder","If f is sufficiently differentiable between a and x, then for some ξ between a and x: f(x)=P_N(x)+f⁽ᴺ⁺¹⁾(ξ)(x−a)ᴺ⁺¹/(N+1)!. This is exact but ξ usually unknown."),
 S("Guaranteed bound","If |f⁽ᴺ⁺¹⁾(t)|≤M throughout segment, error ≤M|x−a|ᴺ⁺¹/(N+1)!. Pick a uniform maximum over the entire segment, not merely the center.","|R_N(x)|≤M|x−a|ᴺ⁺¹/(N+1)!"),
 S("Choose degree","Set the bound less than the target tolerance and increase N until it holds. Check whether zero coefficients permit a higher-order Taylor polynomial with the same expression (e.g. cos polynomial of odd order)."),
 S("Taylor series equals function only with proof","A smooth function has formal Taylor coefficients, but equality to its infinite Taylor series at a point requires remainder→0. For exp, sin, cos factorial denominator dominates fixed powers, proving convergence to the function.")
 ],["Approximate e^0.1 using 1+x+x²/2 and bound error.","P₂(.1)=1.105. Third derivative eᵗ≤e^0.1<1.106 throughout [0,.1]. Bound <1.106·.001/6≈.0001844."],"Do not confuse approximation degree with number of nonzero terms; the remainder uses the derivative order N+1.",[
 Q("For sin x at x=.2, degree 2, using M=1, bound?",.2**3/6,"Third derivative bounded by 1.","(.2)³/3!≈.001333."),
 Q("For degree N=4, denominator in remainder bound?",120,"(N+1)!","5!=120."),
 Q("If Taylor remainder tends to 0 at x, then series?","Equals f(x)","Definition of remainder.","f=P_N+R_N, take limit.",["Equals f(x)","Must diverge","Only equals f(a)"])
 ]),
L("7.5","Taylor and binomial series","Use common Maclaurin series and generalized binomial expansions.","taylor",[
 S("Core series","eˣ=Σxⁿ/n!; sin x=Σ(−1)ⁿx²ⁿ⁺¹/(2n+1)!; cos x=Σ(−1)ⁿx²ⁿ/(2n)!. All converge to their functions for every real x."),
 S("Binomial coefficients","For real α, generalized coefficient binom(α,n)=α(α−1)…(α−n+1)/n!, with binom(α,0)=1. Then (1+x)^α=Σ binom(α,n)xⁿ for |x|<1 (finite polynomial for nonnegative integer α)."),
 S("Construct expansions","Substitute x→g(x), multiply, differentiate or integrate known series where they converge. For √(1+x), α=½ gives 1+x/2−x²/8+x³/16+⋯."),
 S("Control the domain","For general binomial series, endpoints must be considered case by case. A substitution changes where |g(x)|<1. For approximations keep enough order and justify a remainder bound."),
 S("Integrals without elementary form","Expand e^(−x²) and integrate termwise: ∫₀ˣe^(−t²)dt=Σₙ₌₀∞ (−1)ⁿx²ⁿ⁺¹/[n!(2n+1)]. For a fixed x in a convergent regime, finite truncation and a valid bound provide a numerical method.")
 ],["Approximate √1.04 using Taylor degree 2 at x=0 for √(1+x).","1+.04/2−.04²/8=1.0198. The next coefficient is 1/16; alternating terms for 0<x<1 decrease, giving error at most .04³/16=.000004."],"Generalized binomial series has infinite terms unless α is a nonnegative integer; do not apply finite binomial theorem indiscriminately.",[
 Q("Coefficient of x² in (1+x)^(−1/2)?",.375,"α(α−1)/2!","(−.5)(−1.5)/2=3/8."),
 Q("Radius of general non-terminating binomial series around 0?",1,"Ratio limit |x|.","R=1."),
 Q("Coefficient of x^4 in cos x?",1/24,"Fourth derivative at 0 =1.","1/4!."),
 Q("Coefficient of x³ in ∫₀ˣ e^(−t²)dt?",-1/3,"e^(−t²)=1−t²+⋯","Integrate −t² to −x³/3.")
 ])
]},
{title:"Enrichment: curves",sub:"Historical MATH138 topics; verify with your Winter outline",lessons:[
L("8.1","Parametric and vector curves","Understand motion, tangents, and parametric arc length.","parametric",[
 S("Parameterization","A plane curve is r(t)=(x(t),y(t)). The direction is given by increasing t; different parameterizations can trace the same geometric curve at different speeds."),
 S("Tangent and speed","Velocity r′=(x′,y′). Speed=√((x′)²+(y′)²). If x′≠0, dy/dx=y′/x′. Horizontal tangents have y′=0, x′≠0; vertical have x′=0,y′≠0."),
 S("Length","Under a smooth parameterization, length traced is ∫ speed dt. If the curve doubles back, repeated travel counts in this integral."),
 S("Polar relationship","x=r cos θ,y=r sin θ. The same point can have multiple polar coordinates; negative r flips the direction by π. For suitable one-pass polar region, A=½∫ r²dθ; polar arc length integrates √(r²+(dr/dθ)²).")
 ],["Find length of x=3cos t, y=3sin t for 0≤t≤π.","Speed=√(9sin²t+9cos²t)=3; integrate over π to get 3π (a semicircle)."],"The ratio y′/x′ is undefined if x′=0; if both vanish use further analysis.",[
 Q("For x=t²,y=t³ at t=2, slope?",3,"y′/x′=3t²/(2t).","3t/2=3."),
 Q("For r(t)=(4t,3t), speed?",5,"Pythagorean theorem.","√(16+9)=5."),
 Q("Polar r=2 constant, 0≤θ≤π. Area divided by π?",2,"Half integral of 4.","½·4·π=2π.")
 ])
]}
);
window.RESOURCES=[
 {title:"University course description (official archived calendar)",url:"https://ucalendar.uwaterloo.ca/2324/COURSE/course-MATH.html",note:"Historical course scope; search the page for MATH 138."},
 {title:"Waterloo Senate curriculum revision, May 2024",url:"https://uwaterloo.ca/secretariat/sites/default/files/uploads/documents/suc-2024-05-14-agenda-package-open.pdf#page=58",note:"Proposed Fall 2025 revision adds Taylor polynomials/theorem/Big-O and removes parametric curves from the core."},
 {title:"Stephen New · MATH 138 Fall 2024 course archive",url:"https://www.math.uwaterloo.ca/~snew/MATH138/index.html",note:"Historical course archive with lecture notes and assessments. Do not assume the assessment scheme applies in Winter 2027."},
 {title:"Stephen New · MATH 138 lecture notes and exercise index",url:"https://www.math.uwaterloo.ca/~snew/MATH138/Notes/index.html",note:"Go to the original site for notes, exercises and solutions."},
 {title:"Barbara Forrest · Waterloo Calculus 2 lecture index",url:"https://www.math.uwaterloo.ca/~baforres/UCM138/Lectures/BarbsM138Lectures.html",note:"Video and course-note links for personal learning, subject to the authors' terms."},
 {title:"OpenStax · Calculus Volume 2",url:"https://openstax.org/books/calculus-volume-2/pages/preface",note:"Open textbook with supplementary explanation and exercises."},
 {title:"Zack Cramer · MATH 138 notes",url:"https://www.math.uwaterloo.ca/~zcramer/",note:"Independent Waterloo instructor resource, linked to the original."},
 {title:"Waterloo course outlines",url:"https://uwaterloo.ca/math/about/teaching/guidelines-instructors",note:"Your own Winter 2027 instructor outline supersedes this prep guide."}
];
