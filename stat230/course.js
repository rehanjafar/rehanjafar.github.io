/* Original instructional content aligned with the five-chapter STAT 230 syllabus. */
window.CHAPTERS=[
 {title:"Foundations",sub:"Build a probability model",time:"2.5 h"},
 {title:"Rules & conditioning",sub:"Reason with information",time:"4 h"},
 {title:"Discrete random variables",sub:"Model counts and waiting",time:"8 h"},
 {title:"Joint distributions",sub:"Understand relationships",time:"6 h"},
 {title:"Continuous probability",sub:"Densities, transformations and CLT",time:"6 h"}
];
const L=(id,title,tag,goal,lab,blocks,example,trap,qs)=>({id,title,tag,goal,lab,blocks,example,trap,qs});
const B=(h,t,f)=>({h,t,f});
const Q=(q,a,h,e,opts)=>({q,a,h,e,opts});
window.LESSONS=[
L("1.1","What probability means","15 min","Distinguish a random experiment, outcome, event and probability model.","coin",[
 B("Start with uncertainty","A random experiment is a procedure with outcomes that you do not know in advance. A trial is one execution. Define what is recorded before calculating anything. For a coin tossed twice, the four ordered outcomes are HH, HT, TH, TT. The event ‘exactly one head’ contains HT and TH."),
 B("Three interpretations","A classical model assigns equally likely outcomes; a frequency model interprets probability as the long-run fraction of trials satisfying an event; subjective probability quantifies uncertainty using available information. None guarantees exact observed frequencies in a small sample."),
 B("The modeling workflow","Write the experiment, sample space, event and assumptions. Only then assign probabilities. A fair die has six equally likely faces; a loaded die need not. A numerical answer in [0,1] is necessary but not sufficient."),
 B("Prediction vs observation","If a coin has P(H)=0.6, ten tosses need not produce six heads. Repeated independent tosses make the observed fraction concentrate around 0.6, not become exactly 0.6.","observed frequency = successes / trials")
 ],["Two independent fair coin tosses. Find P(exactly one head).","List HH, HT, TH, TT. Two outcomes qualify. Each has probability 1/4. Thus P = 2/4 = 1/2."],"Do not assume outcomes are equally likely simply because you can name them.",[
 Q("Which is an event in a two-toss experiment?","{HT, TH}","An event is a set of outcomes.","The set contains exactly the outcomes with one head.",["{HT, TH}","0.5","A coin","An independent trial"]),
 Q("A fair six-sided die is rolled. P(face exceeds 4)?",1/3,"Count 5 and 6.","2/6 = 1/3."),
 Q("A coin with P(H)=0.6 is tossed 10 times. Must exactly 6 heads occur?","No","Expectation isn't a certainty.","Many different counts are possible.",["Yes","No"])
 ]),
L("1.2","Sample spaces & axioms","25 min","Construct valid probability models and use the complement.","sets",[
 B("What makes a model valid?","The sample space S consists of distinct, exhaustive outcomes. Each trial selects exactly one. Events are subsets of S; ∅ is impossible and S is certain. For a finite model assign nonnegative probabilities to each outcome that sum to one.","P(S)=1; P(A)≥0; P(A∪B)=P(A)+P(B) if A∩B=∅"),
 B("Discrete and continuous spaces","Finite and countably infinite spaces are discrete: e.g. the number of requests received before midnight. A measurement like a waiting duration can take values in an interval and is non-discrete."),
 B("Complement and partition","Aᶜ consists of outcomes outside A. A and Aᶜ partition S. Additivity therefore gives P(Aᶜ)=1−P(A). In a finite model, add the probabilities of the elementary outcomes that belong to the event."),
 B("Equally likely is a special case","For N equally likely elementary outcomes, every outcome has probability 1/N. The classical ratio counts qualifying outcomes only when the chosen elementary outcomes genuinely have equal probabilities.","P(A)=|A|/|S|")
 ],["Three server states idle, busy, offline have probabilities 0.20, 0.65, 0.15. Find P(available).","Available = {idle,busy}. Add disjoint elementary outcomes: 0.20+0.65=0.85. Equivalently 1−0.15."],"Two categories such as even/odd on a biased die are not necessarily equally probable.",[
 Q("If P(A)=0.72, find P(Aᶜ).",0.28,"Use normalization.","1−0.72=0.28."),
 Q("Which probability model is valid?","0.1, 0.4, 0.5","Check nonnegativity and total one.","All entries are nonnegative and add to 1.",["0.1, 0.4, 0.5","0.3, 0.3, 0.3","−0.1, 0.6, 0.5"]),
 Q("If A⊆B and P(B)=0.6, can P(A)=0.8?","No","A is only part of B.","Monotonicity gives P(A)≤P(B).",["Yes","No"])
 ]),
L("1.3","Counting: permutations & combinations","45 min","Select the correct counting method, including repeated objects.","count",[
 B("Multiplication principle","When choices occur in successive stages, multiply the number of available options at each stage (when the branch counts are uniform). For disjoint alternative ways of completing a task, add their counts."),
 B("Order matters","A permutation of r distinct items selected from n without replacement has n!/(n−r)! possibilities. With replacement and order, there are nʳ possibilities.","P(n,r)=n!/(n−r)!"),
 B("Order does not matter","Choosing r from n distinct objects without replacement gives C(n,r). Each unordered group corresponds to r! ordered arrangements, hence division by r!. For repeated symbols in a fixed arrangement, divide by the factorial of each multiplicity.","C(n,r)=n!/[r!(n−r)!]; n!/(n₁!⋯nₖ!)"),
 B("Constraints & complements","Choose positions for a constrained class of objects or subtract forbidden arrangements from all arrangements. Repeated independent choices may share a value; draws without replacement cannot reuse a physical item. Define exactly what is distinguishable."),
 B("Combinations as probabilities","If every size-r subset is equally likely, count favourable subsets by multiplying independent selection counts from each group and divide by C(n,r). This leads directly to the hypergeometric distribution.")
 ],["A team of 4 is chosen uniformly from 7 programmers and 5 designers. Find P(exactly 2 designers).","Choose 2 from 5 and 2 from 7: C(5,2)C(7,2)=210. Total C(12,4)=495. Ratio 210/495=14/33."],"Do not divide by r! twice; use a consistent ordered or unordered denominator and numerator.",[
 Q("How many ordered 3-letter codes from 8 distinct letters, no repeats?",336,"8 choices, then 7, then 6.","8×7×6=336."),
 Q("Choose 3 people out of 8 for an unordered committee.",56,"Divide ordered arrangements by 3!","C(8,3)=56."),
 Q("How many distinct arrangements of AABBC?",30,"Start with 5!, divide by the duplicate multiplicities.","5!/(2!2!)=30."),
 Q("A 4-digit PIN can start with 0 and repeat digits. Number of PINs?",10000,"There are four independent choices of ten.","10⁴=10000.")
 ]),
L("2.1","Events & set operations","25 min","Translate words into union, intersection and complement.","sets",[
 B("Read logic literally","A∪B means A or B or both. A∩B means both. Aᶜ means not A. A\u2216B means A but not B. ‘Exactly one’ is (A∩Bᶜ)∪(Aᶜ∩B). ‘Neither’ is outside their union."),
 B("De Morgan’s laws","Taking a complement swaps unions and intersections and complements the component events. This is often the fastest path to at least one.","(A∪B)ᶜ=Aᶜ∩Bᶜ; (A∩B)ᶜ=Aᶜ∪Bᶜ"),
 B("Partition into regions","Any two events partition the sample space into four disjoint cells: both, A only, B only, neither. Express complicated events as sums of these cells to avoid counting the same outcome twice.")
 ],["P(A only)=.25, P(B only)=.35, P(both)=.15. Find P(neither).","The union consists of three disjoint regions, so P(A∪B)=.75; its complement is .25."],"‘Or’ is inclusive unless the question explicitly says exactly one.",[
 Q("Which expression means neither A nor B?","Aᶜ∩Bᶜ","Negate the union.","De Morgan's law.",["Aᶜ∩Bᶜ","A∩B","Aᶜ∪Bᶜ"]),
 Q("P(A only)=.2 and P(B only)=.4. P(exactly one)?",.6,"Those two regions don't overlap.",".2+.4=.6."),
 Q("If P(A)=.4 and P(A∩B)=.15, P(A only)?",.25,"Remove the overlap.",".4−.15=.25.")
 ]),
L("2.2","Addition rules & inclusion–exclusion","30 min","Compute unions without double counting.","sets",[
 B("Two-event identity","Adding P(A) and P(B) counts the overlap twice; subtract the intersection once. If the events are disjoint, the overlap is zero.","P(A∪B)=P(A)+P(B)−P(A∩B)"),
 B("Three events","Add the single-event probabilities, subtract all three pairwise intersections, then add the triple intersection back once. The triple was counted three times and removed three times.","P(A∪B∪C)=ΣP(single)−ΣP(pair) + P(A∩B∩C)"),
 B("Bounds and checking","The union is at least as probable as either event and at most the smaller of 1 and the sum. The intersection lies between max(0,P(A)+P(B)−1) and min(P(A),P(B)). These checks catch impossible input and arithmetic.")
 ],["P(A)=.55, P(B)=.40, P(A∩B)=.20. Compute P(A∪B) and P(exactly one).","Union .55+.40−.20=.75. Exactly one subtracts the both region from the union: .75−.20=.55."],"Disjoint events cannot both occur; independence is not the same thing.",[
 Q("P(A)=.7, P(B)=.5, P(both)=.3. P(either)?",.9,"Subtract double-counted overlap.",".7+.5−.3=.9."),
 Q("P(A)=.8, P(B)=.6. Minimum possible P(both)?",.4,"Union cannot exceed 1.","max(0,.8+.6−1)=.4."),
 Q("Three events each P=.3, each pair intersection=.1, triple=.05. P(union)?",.65,"Alternate signs.",".9−.3+.05=.65.")
 ]),
L("2.3","Independent and dependent events","30 min","Test independence and handle repeated experiments.","coin",[
 B("What independence means","Knowing B occurred does not change P(A). For positive P(B), this means P(A|B)=P(A), equivalent to the product identity. The product identity works even when a probability is zero.","P(A∩B)=P(A)P(B)"),
 B("Do not confuse independence and disjointness","If two positive-probability events are disjoint, observing one makes the other impossible, so they are dependent. Independent events may happen together."),
 B("Multiple events","Mutual independence requires the product formula for every subset of at least two events. Pairwise independence only checks pairs and is weaker. Independent trials give P(no successes in n)= (1−p)ⁿ."),
 B("Sampling","Drawing with replacement from a fixed urn gives independent draws when the randomization is independent. Without replacement changes the composition, generally making successive outcomes dependent.")
 ],["Two machines fail independently with probabilities .1 and .2. Probability at least one fails?","Use the complement: neither fails with probability .9×.8=.72, so at least one fails with probability .28."],"Only multiply marginal probabilities when independence is justified.",[
 Q("A and B independent, P(A)=.4, P(B)=.5. P(both)?",.2,"Use the product.",".4×.5=.2."),
 Q("P(A)=.3, P(B)=.4, P(A∩B)=0. Are A and B independent?","No","Check .3×.4.","The product is .12, not zero.",["Yes","No"]),
 Q("Four independent trials, success probability .25. P(at least one success)?",1-.75**4,"Complement all failures.","1−.75⁴≈.6836.")
 ]),
L("2.4","Conditional probability, trees & Bayes","55 min","Update probabilities after observing evidence.","bayes",[
 B("Conditioning changes the reference class","Restrict the sample space to outcomes satisfying B and renormalize. The numerator counts outcomes satisfying both A and B. The denominator must be positive.","P(A|B)=P(A∩B)/P(B)"),
 B("Chain rule","Multiplying a marginal by a conditional probability recovers the joint. For three events, each step conditions on the preceding intersections. Draw a tree; multiply along one path, add disjoint paths.","P(A∩B∩C)=P(A)P(B|A)P(C|A∩B)"),
 B("Total probability","If H₁,…,Hₖ partition S, every occurrence of E belongs to one branch. Compute each branch and add.","P(E)=Σᵢ P(E|Hᵢ)P(Hᵢ)"),
 B("Bayes’ theorem","To reverse the conditioning, use the joint numerator and normalize across all causes. The prior is P(H), likelihood P(E|H), evidence P(E), and posterior P(H|E). A low base rate can dominate a high likelihood.","P(Hᵢ|E)=P(Hᵢ)P(E|Hᵢ)/ΣⱼP(Hⱼ)P(E|Hⱼ)")
 ],["2% of components are defective. A scanner flags 95% of defective and 4% of good components. Given a flag, probability defective?","Defective & flagged=.02×.95=.019. Good & flagged=.98×.04=.0392. Total=.0582. Posterior=.019/.0582≈.3265."],"P(H|E) is not P(E|H). Always compute the denominator using all possible branches.",[
 Q("P(A∩B)=.18, P(B)=.6. P(A|B)?",.3,"Restrict to B.",".18/.6=.3."),
 Q("P(A)=.3 and P(B|A)=.8. P(A∩B)?",.24,"Multiply along the branch.",".3×.8=.24."),
 Q("30% of packages use route A with late rate .2; rest use route B with late rate .1. Overall late probability?",.13,"Weighted sum by route.",".3×.2+.7×.1=.13."),
 Q("30% of packages use route A (late rate .2); the remaining 70% use route B (late rate .1). P(A|late)?",.06/.13,"Divide A-and-late by total late.",".06/.13≈.4615.")
 ]),
L("3.1","Random variables, PMFs & CDFs","40 min","Turn outcomes into numerical random variables and compute distribution functions.","discrete",[
 B("Random variable versus outcome","A random variable X maps each outcome to a real number. Distinct outcomes may map to the same value. A discrete X takes finite or countably many values, called its support."),
 B("Probability mass function","The PMF f(x)=P(X=x) assigns probability to individual support values. It must be nonnegative and sum to one. Outside the support it is zero.","Σₓ f(x)=1"),
 B("Cumulative distribution function","F(x)=P(X≤x) is nondecreasing, right-continuous, ranges from 0 to 1, and has jumps at support points. The jump equals the PMF. For integers, P(a≤X≤b)=F(b)−F(a−1).","F(x)=Σᵤ≤ₓ f(u)"),
 B("Build distributions from outcomes","List values of X, group outcomes sharing a value, add their probabilities. For a constant c, X=c with probability 1; it is still a random variable. Distinguish F(x) from f(x).")
 ],["X has probabilities P(0)=.1, P(1)=.2, P(2)=.4, P(3)=.3. Find F(1.5) and P(X≥2).","Only 0 and 1 are at most 1.5: F(1.5)=.3. P(X≥2)=1−F(1)=.7."],"A CDF at a noninteger argument is well-defined; it is not a PMF.",[
 Q("PMF at x=0,1,2 is k,2k,3k. Find k.",1/6,"Mass totals one.","6k=1."),
 Q("P(X=0)=.3, P(X=1)=.4, P(X=2)=.3. F(1)?",.7,"Include the mass at 1.",".3+.4=.7."),
 Q("If F(4)=.8, P(X>4)?",.2,"Use complement.","1−.8=.2.")
 ]),
L("3.2","Functions of discrete random variables","25 min","Find the distribution of a transformed variable.","transform",[
 B("Map then collect","For Y=g(X), list each possible y and add masses of all x satisfying g(x)=y. The inverse may not be unique. This is a probability-preserving map, not the same as transforming every probability value.","P(Y=y)=Σₓ:g(x)=y P(X=x)"),
 B("Useful examples","Absolute value, squaring, indicators, and linear rescaling occur frequently. An indicator I(A) is 1 if event A occurs and 0 otherwise. Its mean equals P(A)."),
 B("CDF approach","The event {Y≤y} is exactly {g(X)≤y}. Rewrite in terms of X and then use its distribution. For a decreasing function, reverse inequalities correctly.")
 ],["X is uniform on −2, −1, 0, 1, 2. Y=X². Find its PMF.","Y=0 from x=0 has 1/5. Y=1 from ±1 has 2/5; Y=4 from ±2 has 2/5. No other values occur."],"When squaring or taking absolute value, combine all preimages.",[
 Q("X uniform on −1,0,1. P(X²=1)?",2/3,"Two input values yield 1.","2 out of 3."),
 Q("P(X=0)=.2, P(X=1)=.8. Y=3X+2. P(Y=5)?",.8,"Solve 3X+2=5.","It occurs iff X=1."),
 Q("For I(A) with P(A)=.4, P(I(A)=0)?",.6,"0 means A did not occur.","1−.4=.6.")
 ]),
L("3.3","Expectation, variance & moments","50 min","Compute weighted averages, variability, and transformations.","discrete",[
 B("Expected value","E[X] is a probability-weighted average, defined when the expectation exists. It need not be a possible observation. For g(X), compute directly by weighting g(x) with the original mass (LOTUS).","E[g(X)]=Σₓg(x)f(x)"),
 B("Linearity","E[aX+b]=aE[X]+b; expectation of a sum equals the sum of expectations regardless of dependence. An indicator has mean p, so expected counts can be calculated as sums of indicators."),
 B("Variance","Variance is the expected squared deviation from the mean. Expand (X−μ)² to get E[X²]−μ². Standard deviation is its square root and has the units of X.","Var(X)=E[X²]−E[X]²; Var(aX+b)=a²Var(X)"),
 B("Raw and central moments","The rth raw moment is E[Xʳ]; a central moment is E[(X−μ)ʳ]. First raw moment is the mean, second central moment is variance. E[X²] is generally not E[X]².")
 ],["X takes 0,2,4 with probabilities .25,.5,.25. Find E[X], Var(X), Var(3X−1).","Mean=0+.5·2+.25·4=2. E[X²]=.5·4+.25·16=6. Variance=6−4=2. Rescaled variance=9·2=18."],"Variance changes by the square of the scale, but a shift has no effect.",[
 Q("X=1 with probability .3 and 0 otherwise. E[X]?",.3,"Use a weighted sum.","1(.3)+0(.7)=.3."),
 Q("E[X]=3 and E[X²]=13. Var(X)?",4,"Subtract the squared mean.","13−9=4."),
 Q("Var(X)=5. Var(−2X+10)?",20,"Square −2; ignore the shift.","4×5=20."),
 Q("E[X]=7. E[2X−5]?",9,"Linearity.","2×7−5=9.")
 ]),
L("3.4","Moment generating functions","35 min","Use derivatives and known MGFs to identify distributions.","mgf",[
 B("Definition","The moment generating function (MGF) of X is E[eᵗˣ] for t in its domain. For a discrete variable this is a weighted sum of exponentials. If finite on an open interval about zero, it determines the distribution.","Mₓ(t)=Σₓ eᵗˣf(x); Mₓ(0)=1"),
 B("Generate moments","Differentiate inside the expectation when justified by MGF existence near zero. The first derivative at 0 gives the mean; the second gives E[X²]. More generally the rth derivative at 0 gives E[Xʳ].","E[X]=M′(0); Var(X)=M″(0)−[M′(0)]²"),
 B("Transform and combine","M_{aX+b}(t)=eᵇᵗMₓ(at). Independence factors the MGF of sums into the product of individual MGFs. The uniqueness theorem lets you recognize a familiar distribution from its MGF.")
 ],["Mₓ(t)=.3+.7e²ᵗ. Find the distribution, mean and variance.","The terms reveal P(X=0)=.3 and P(X=2)=.7. M′(0)=1.4; M″(0)=2.8; variance=2.8−1.96=.84."],"The derivative must be evaluated at zero; M(t) itself is not the mean.",[
 Q("For a valid MGF, M(0)=?",1,"e⁰=1.","Expectation of 1."),
 Q("M(t)=.6+.4eᵗ. E[X]?",.4,"Differentiate once.","M′(0)=.4."),
 Q("M′(0)=2, M″(0)=7. Variance?",3,"Subtract square of first derivative.","7−4=3.")
 ]),
L("3.5a","Discrete uniform & binomial","40 min","Recognize fixed-trial count models and find exact tails.","dist:binomial",[
 B("Discrete uniform","X~DU(a,b) is equally likely on consecutive integers a through b. The support contains b−a+1 values. Mean is midpoint; variance differs from continuous uniform.","f(x)=1/(b−a+1); μ=(a+b)/2; σ²=(b−a)(b−a+2)/12"),
 B("Bernoulli trials","A Bernoulli variable is 1 with probability p and 0 otherwise. n independent trials with the same p produce the binomial count. Every sequence with x successes has probability pˣ(1−p)ⁿ⁻ˣ; choose which x positions contain successes."),
 B("Binomial model","X~Bin(n,p), support {0,…,n}. Mean and variance follow by writing X as a sum of independent indicators.","f(x)=C(n,x)pˣ(1−p)ⁿ⁻ˣ; μ=np; σ²=np(1−p); M(t)=(1−p+peᵗ)ⁿ"),
 B("Compute tails","For at least k, use 1−F(k−1). For at most k, sum through k. For exactly k use a single PMF term. If trials have varying success probabilities or are dependent, a binomial distribution usually does not apply.")
 ],["A test suite has 8 independent cases with probability .2 of failing. Find P(exactly 2 fail).","Choose 2 failure positions: C(8,2)(.2)²(.8)⁶=28·.04·.262144≈.2936."],"The number of trials must be fixed, not the number of successes.",[
 Q("X~Bin(12,.25). E[X]?",3,"np.","12×.25=3."),
 Q("X~Bin(10,.2). P(X=0)?",.8**10,"All trials must fail.","(.8)¹⁰≈.1074."),
 Q("DU(2,6). Variance?",2,"Use (b−a)(b−a+2)/12.","4×6/12=2."),
 Q("X~Bin(4,.5). P(X≥3)?",5/16,"Include counts 3 and 4.","4/16+1/16=5/16.")
 ]),
L("3.5b","Hypergeometric: sampling without replacement","35 min","Model successes from a finite population.","dist:hyper",[
 B("When to use it","A population of N physical items contains r successes. Select n distinct items uniformly without replacement. X counts successes. Unlike binomial, each draw changes the population."),
 B("Derive the probability","There are C(N,n) equally likely sample subsets. An x-success sample contains x from the success group and n−x from the remaining failures. Require both group counts to be feasible.","f(x)=C(r,x)C(N−r,n−x)/C(N,n)"),
 B("Support and moments","The smallest count is max(0,n−N+r); largest is min(r,n). If p=r/N, mean=np. The negative dependence reduces variance relative to binomial; the finite population correction is (N−n)/(N−1), N>1.","Var(X)=np(1−p)(N−n)/(N−1)"),
 B("Approximation","If the sample is small relative to the population, the changing proportions are small; binomial may be an approximation. Do not substitute when the exact model is requested.")
 ],["A bin has 12 sensors, 4 faulty. Choose 3 without replacement. P(exactly one faulty)?","C(4,1)C(8,2)/C(12,3)=112/220=28/55≈.5091."],"The numerator counts samples, not ordered draw sequences.",[
 Q("HG(20,5,4): expected successes?",1,"n r/N.","4×5/20=1."),
 Q("N=8,r=3,n=6. Minimum possible successes?",1,"Only 5 failures exist.","6−5=1."),
 Q("N=10,r=4,n=2. P(X=2)?",6/45,"Both selected from 4 successes.","C(4,2)/C(10,2)=6/45.")
 ]),
L("3.5c","Geometric & negative binomial","40 min","Model failures before a target number of successes.","dist:geo",[
 B("Stopping instead of counting","In STAT 230, Geo(p) counts failures before the first success, so the support starts at 0. If X=x, x failures followed by one success occur. The total number of trials is X+1.","P(X=x)=p(1−p)ˣ; E[X]=(1−p)/p; Var(X)=(1−p)/p²"),
 B("Memorylessness","Given m failures have occurred, the remaining failure count has the original distribution. For failures convention, P(X≥m+n | X≥m)=P(X≥n)=(1−p)ⁿ. Independent trials do not remember the previous attempts."),
 B("Negative binomial","NB(k,p) counts failures before the kth success. The final trial is forced to succeed. Among the preceding x+k−1 trials choose k−1 success positions.","P(X=x)=C(x+k−1,k−1)pᵏ(1−p)ˣ; μ=k(1−p)/p; σ²=k(1−p)/p²"),
 B("MGFs and total trials","Geo has M(t)=p/[1−(1−p)eᵗ] for (1−p)eᵗ<1. NB is the sum of k independent Geo variables, so its MGF is the kth power. Total trials T=X+k.")
 ],["Attempts succeed independently with p=.25. P(3 failures before the second success)?","There are 4 positions before the final success; choose 1 previous success. P=4(.25)²(.75)³≈.10547."],"Some books count trials until success. Here count failures, then add k if asked for total trials.",[
 Q("Geo(.2): P(X=0)?",.2,"Success immediately.","p=.2."),
 Q("Geo(.25): E[failures]?",3,"(1−p)/p.",".75/.25=3."),
 Q("NB(3,.5): expected total trials?",6,"Failures mean 3; add the 3 successes.","3/.5=6."),
 Q("Geo(.3): P(X≥2)?",.49,"At least two failures first.",".7²=.49.")
 ]),
L("3.5d","Poisson arrivals & rare events","35 min","Recognize count-rate problems and scale time intervals.","dist:poisson",[
 B("Poisson distribution","X~Poi(μ) models a count in a fixed interval under a suitable constant-rate independent-increment process. μ is expected count in that interval; the support is all nonnegative integers.","P(X=x)=exp(−μ) μˣ/x!; E[X]=Var(X)=μ; M(t)=exp[μ(eᵗ−1)]"),
 B("Rate versus mean","If events arrive at average rate λ per unit time, the mean for length t is μ=λt. Adjust units first. Counts in disjoint intervals of a homogeneous Poisson process are independent."),
 B("Poisson approximation to binomial","When n is large and p small, Bin(n,p) can resemble Poi(np). Preserve the exact binomial when exact answers are required. Poisson has unbounded support; binomial does not."),
 B("Sums","Independent Poisson counts add to another Poisson with mean equal to the sum of their means. This follows from multiplication of the MGFs.")
 ],["A service receives 6 messages/hour under a Poisson process. Probability of zero during 15 minutes?","Convert 15 min to .25 hours. μ=6·.25=1.5. P(X=0)=e⁻¹·⁵≈.22313."],"Do not confuse the rate per unit with expected count over the requested interval.",[
 Q("A Poisson process has rate 8 per hour. Mean in 30 min?",4,"Half an hour.","8×.5=4."),
 Q("X~Poi(2). P(X=0)?",Math.exp(-2),"Use PMF with 0!=1.","e⁻²≈.1353."),
 Q("Independent X~Poi(3), Y~Poi(5). Var(X+Y)?",8,"Sum independent variances.","3+5=8."),
 Q("Bin(200,.01) approximates which model?","Poi(2)","Compute np.","200×.01=2.",["Poi(2)","Poi(.01)","Geo(.01)"])
 ]),
L("4.1","Joint, marginal & conditional distributions","45 min","Read a joint probability table and test independence.","joint",[
 B("Joint PMF","For discrete X,Y the joint mass p(x,y)=P(X=x,Y=y) is nonnegative and sums to one over all pairs. The support may omit pairs even when each coordinate is individually possible."),
 B("Marginals","To obtain the distribution of X, sum out Y. For Y, sum out X. A row or column total is a marginal probability.","pₓ(x)=Σᵧp(x,y); pᵧ(y)=Σₓp(x,y)"),
 B("Conditionals","Given Y=y with positive marginal probability, divide the joint mass by pᵧ(y). The resulting conditional PMF over X sums to one. Multiple conditioning values can yield different distributions.","pₓ|ᵧ(x|y)=p(x,y)/pᵧ(y)"),
 B("Independence","X and Y are independent precisely when every cell equals the product of its marginals. One matching cell alone need not prove it for arbitrary tables. For a function of two variables, sum masses over all pairs mapping to the target.")
 ],["Joint probabilities (X rows, Y columns): row 0 = [.1,.3], row 1 = [.2,.4]. Find P(X=1|Y=1).","P(Y=1)=.3+.4=.7. Joint P(1,1)=.4. Conditional=.4/.7=4/7."],"Normalize by the conditioning variable's marginal, not by the total of the row you are predicting.",[
 Q("Table [[.1,.2],[.3,.4]]. P(X=0)?",.3,"Sum row 0.",".1+.2=.3."),
 Q("Joint table [[.1,.2],[.3,.4]], rows X and columns Y. P(Y=0|X=1)?",3/7,"Divide joint .3 by row total .7.","3/7≈.4286."),
 Q("Joint table [[.1,.2],[.3,.4]], rows X and columns Y. Are X and Y independent?","No","Compare cell .1 to .3×.4.",".1≠.12.",["Yes","No"])
 ]),
L("4.2","Multinomial distribution","30 min","Extend the binomial to multiple outcome categories.","multinomial",[
 B("Model","Repeat n independent trials. Each trial belongs to one of k categories with probabilities p₁,…,pₖ summing to 1. Xᵢ counts occurrences of category i and the counts sum to n."),
 B("Probability formula","For a feasible count vector, all orderings have the same probability. The multinomial coefficient counts these arrangements.","P(X₁=x₁,…,Xₖ=xₖ)=n!/(x₁!⋯xₖ!) ∏pᵢˣⁱ"),
 B("Marginals and covariance","Each individual category count is Bin(n,pᵢ). Distinct category counts are dependent because the total is fixed. Cov(Xᵢ,Xⱼ)=−npᵢpⱼ for i≠j. Combining categories adds their probabilities.")
 ],["Five independent requests: A with .2, B with .3, C with .5. P(1 A,2 B,2 C)?","5!/(1!2!2!) × .2 × .3² × .5² = 30×.2×.09×.25=.135."],"Independent trials do not imply independent category counts from those same trials.",[
 Q("MN(10; .2,.3,.5). E[X₂]?",3,"Marginal is Bin(10,.3).","10×.3=3."),
 Q("MN(10; .2,.3,.5). Cov(X₁,X₂)?",-.6,"−np₁p₂.","−10×.2×.3=−.6."),
 Q("Three trials, categories .2,.3,.5. P(one of each)?",.18,"3! orderings.","6×.2×.3×.5=.18.")
 ]),
L("4.3","Covariance & correlation","40 min","Measure linear association and work with joint expectations.","joint",[
 B("Joint expectation","For any function g(X,Y), sum g(x,y)p(x,y) over all supported pairs. In particular, E[XY] uses x times y in each cell."),
 B("Covariance","Cov(X,Y)=E[(X−μₓ)(Y−μᵧ)]=E[XY]−E[X]E[Y]. Positive covariance means above-mean deviations tend to align; negative means they tend to oppose.","Cov(X,Y)=E[XY]−μₓμᵧ"),
 B("Correlation","Divide covariance by both standard deviations to obtain a unitless number in [−1,1], provided both variances are positive. Correlation ±1 means an exact nonconstant affine relationship almost surely.","ρ=Cov(X,Y)/(σₓσᵧ)"),
 B("Independence vs no correlation","Independence implies zero covariance when moments exist. Zero covariance does not imply independence; for symmetric X, Y=X² is dependent while Cov(X,Y)=0 if third and first moments vanish.")
 ],["E[X]=2, E[Y]=3, E[XY]=8, Var(X)=4, Var(Y)=9. Compute covariance and correlation.","Cov=8−6=2. σₓσᵧ=2·3=6. ρ=2/6=1/3."],"Zero covariance rules out linear association, not every type of dependence.",[
 Q("E[X]=2, E[Y]=4, E[XY]=7. Cov?",-1,"Subtract product of means.","7−8=−1."),
 Q("Cov=3, σₓ=2, σᵧ=3. Correlation?",.5,"Divide by both deviations.","3/6=.5."),
 Q("Does zero covariance always establish independence?","No","Consider Y=X² with symmetric X.","Nonlinear deterministic dependence can have zero covariance.",["Yes","No"])
 ]),
L("4.4","Sums and linear combinations","45 min","Combine means, variances and distributions correctly.","sum",[
 B("Linearity of means","For W=aX+bY+c, E[W]=aE[X]+bE[Y]+c with no independence requirement."),
 B("Variance with covariance","Expand the centered square. Covariance is bilinear; constants vanish. For many variables add squared-coefficient variances and twice all pair covariances.","Var(aX+bY)=a²Var(X)+b²Var(Y)+2abCov(X,Y)"),
 B("Independent sums","If independent, the covariance vanishes. Its distribution may be computed using convolution: for integer X,Y, sum P(X=x)P(Y=w−x) over x. Without independence use the joint PMF instead.","P(X+Y=w)=Σₓpₓ(x)pᵧ(w−x) (independent)"),
 B("MGF shortcut","Independent binomials with common p combine trial counts; independent Poissons combine means; independent negative binomials with common p combine target success counts. Independence alone does not imply any sum stays in the same family."),
 B("Sample mean","For n iid Xᵢ with mean μ and variance σ², E[X̄]=μ and Var(X̄)=σ²/n. Standard error is σ/√n.")
 ],["Var(X)=4, Var(Y)=9, Cov(X,Y)=2. Find Var(2X−Y).","4×4+1×9+2×2×(−1)×2=16+9−8=17."],"Subtracting a variable does not subtract its variance; covariance determines the cross term.",[
 Q("Independent X,Y with variances 4,9: Var(X−Y)?",13,"Independent covariance zero.","4+9=13."),
 Q("Cov(X,Y)=1, Var(X)=2, Var(Y)=3. Var(X+Y)?",7,"Add 2Cov.","2+3+2=7."),
 Q("n=25 iid variables, each variance 100. SD of mean?",2,"σ/√n.","10/5=2.")
 ]),
L("4.5","Markov, Chebyshev & law of large numbers","35 min","Bound probabilities with limited information.","bounds",[
 B("Markov’s inequality","If X≥0 and a>0, the expected value is at least a times the mass on {X≥a}. This yields an upper bound that can be loose but needs only the mean.","P(X≥a)≤E[X]/a"),
 B("Chebyshev’s inequality","Apply Markov to (X−μ)². For any d>0 and finite variance, the chance of deviation at least d is no more than σ²/d². Bound clipped at 1 if necessary.","P(|X−μ|≥d)≤σ²/d²; P(|X−μ|<d)≥1−σ²/d²"),
 B("Weak law of large numbers","For independent identically distributed variables of finite variance, the sample mean concentrates around μ as n grows. Chebyshev bounds the chance of an error ≥d by σ²/(nd²). This converges to zero."),
 B("What bounds do not say","An inequality is not an exact probability. LLN concerns convergence of averages, not a guarantee of exact balance or a claim that the raw data become normally distributed.")
 ],["A nonnegative batch processing time has mean 15 minutes. Bound P(X≥60). If variance=16, bound P(|X−15|≥8).","Markov: ≤15/60=.25. Chebyshev: ≤16/64=.25. Neither bound states the actual probability."],"Markov requires nonnegative X; Chebyshev uses the deviation, not the raw threshold.",[
 Q("X≥0, E[X]=5. Markov upper bound P(X≥20)?",.25,"Mean divided by threshold.","5/20=.25."),
 Q("Var(X)=9. Chebyshev upper bound for |X−μ|≥6?",.25,"9/6².","9/36=.25."),
 Q("n=100 iid with variance 16. Chebyshev bound P(|X̄−μ|≥1)?",.16,"Variance of average is 16/100.","16/100=.16.")
 ]),
L("4.6","Conditional expectation & distribution","45 min","Reason about a random variable once another is observed.","joint",[
 B("Conditional PMFs","To obtain X|Y=y, normalize the corresponding column of the joint table. Its moments are computed with that conditional mass instead of the marginal mass."),
 B("Conditional expectation","E[X|Y=y] is a function of y. Thus E[X|Y] is itself a random variable. The law of total expectation averages this function with respect to Y.","E[X]=Σᵧ E[X|Y=y]P(Y=y)"),
 B("Total variance (useful extension)","Separate average uncertainty within the conditioning groups from uncertainty between group means. This identity follows from expanding E[X²]−E[X]².","Var(X)=E[Var(X|Y)]+Var(E[X|Y])"),
 B("Conditioning independent Poisson counts","For independent X~Poi(μ₁), Y~Poi(μ₂), conditional on X+Y=n, X~Bin(n,μ₁/(μ₁+μ₂)), if total mean is positive. Derive by dividing joint product by the Poisson total PMF.")
 ],["Two workloads: with probability .6, expected jobs=4; with probability .4, expected jobs=10. Find unconditional mean.","Apply total expectation: .6×4+.4×10=6.4."],"The mean conditional on Y cannot normally be replaced by the unconditional mean.",[
 Q("P(Y=0)=.25, E[X|Y=0]=2, E[X|Y=1]=6, P(Y=1)=.75. E[X]?",5,"Weight the conditional means.",".25×2+.75×6=5."),
 Q("Independent Poi(2) and Poi(3). Given total 10, E[first count]?",4,"Conditional binomial p=2/5.","10×2/5=4."),
 Q("Within-group mean variance E[Var(X|Y)]=3; variance of group means=2. Var(X)?",5,"Use total variance.","3+2=5.")
 ]),
L("5.1","Continuous random variables, PDFs & CDFs","45 min","Interpret density as area and derive valid CDFs.","density",[
 B("A different kind of random variable","Measurements on intervals are commonly modeled by continuous random variables. A PDF f(x) is a nonnegative function whose integral over all real x equals 1. A single point has probability 0, even when f(x)>0."),
 B("Probability is area","Integrate density over the event interval. A density value can exceed 1 when the distribution is concentrated on a narrow interval. Only its integral represents probability.","P(a<X<b)=∫ₐᵇ f(x) dx; ∫₋∞^∞ f(x) dx=1"),
 B("CDF and PDF","F(x)=∫₋∞ˣ f(u) du; where differentiable, f(x)=F′(x). CDFs start at 0, end at 1 and are nondecreasing. Use the fundamental theorem of calculus; handle each piece of a piecewise support.","P(a<X≤b)=F(b)−F(a)"),
 B("Quantiles and medians","For a continuous strictly increasing CDF on its support, the p-quantile solves F(q)=p. The median is the .5 quantile. More generally define the quantile as the smallest x where F(x)≥p.")
 ],["Let f(x)=cx on 0<x<2 and 0 elsewhere. Find c and P(X<1).","Integrate: c∫₀²x dx=2c=1, c=.5. F(1)=∫₀¹.5x dx=.25."],"Never treat f(x) itself as P(X=x).",[
 Q("f(x)=c on 0<x<4. Find c.",.25,"Area of rectangle is 4c.","4c=1."),
 Q("For f(x)=2x on (0,1), P(X≤.5)?",.25,"Integrate 2x from 0 to .5.","(.5)²=.25."),
 Q("If X is continuous, P(X=2)?",0,"A singleton has zero area.","Zero."),
 Q("F(2)=.3, F(5)=.8. P(2<X≤5)?",.5,"Subtract CDF values.",".8−.3=.5.")
 ]),
L("5.2","Transformations of continuous variables","45 min","Use CDF methods and the Jacobian formula.","transformC",[
 B("Start with the CDF","For Y=g(X), write Fᵧ(y)=P(g(X)≤y), solve for the corresponding region of x, and differentiate. This works even when g is not one-to-one; split regions as necessary."),
 B("Monotone transformation","If g is differentiable and strictly monotone on the support, solve x=g⁻¹(y). Density transforms by the absolute derivative of the inverse, which adjusts area to the new coordinate.","fᵧ(y)=fₓ(g⁻¹(y)) |d g⁻¹(y)/dy|"),
 B("Affine case","For Y=aX+b, a≠0, support is transformed, and fᵧ(y)=fₓ((y−b)/a)/|a|. Forgetting the denominator changes total probability. Negative a reverses the interval endpoints."),
 B("Nonmonotone case","Split into monotone branches and sum densities over all inverse roots within the support. For Y=X², roots ±√y may both matter. Use the CDF approach to avoid missing roots.")
 ],["X~U(0,1), Y=X². Find the PDF of Y.","For 0<y<1, Fᵧ(y)=P(X≤√y)=√y. Differentiate: fᵧ(y)=1/(2√y). Outside (0,1) density is zero."],"Always state the transformed support, and use absolute values for a decreasing inverse.",[
 Q("X~U(0,1), Y=2X+3. PDF inside its support?",.5,"Scale stretches length by 2.","1/2."),
 Q("X~U(0,1), Y=X². Fᵧ(.25)?",.5,"X≤sqrt(.25).",".5."),
 Q("Y=−3X+1 with X~U(0,1). Lower endpoint of Y support?",-2,"Evaluate both endpoints and reorder.","1−3=−2.")
 ]),
L("5.3","Continuous expectation, variance & MGFs","40 min","Calculate continuous moments and recognize when they exist.","density",[
 B("Integrate instead of sum","For continuous X with density f, expectation of g(X) is the integral of g(x)f(x), assuming it exists. Mean, variance and linearity retain their discrete forms.","E[g(X)]=∫ g(x)f(x) dx; Var(X)=E[X²]−μ²"),
 B("Moment existence","A proper density may have no finite mean or variance if its tails decay too slowly. Improper integrals must converge; do not cancel divergent positive and negative parts."),
 B("MGFs","M(t)=∫eᵗˣf(x)dx. The same derivative identities hold when the MGF exists near zero. Compute by integrating over the relevant support and check convergence."),
 B("Expected transformed value","You usually do not need the entire distribution of g(X) just to compute its mean. Integrate against the original density. This avoids an often tedious change of variables.")
 ],["X has density f(x)=3x² for 0<x<1. Compute mean and variance.","E[X]=∫₀¹3x³ dx=3/4. E[X²]=∫₀¹3x⁴ dx=3/5. Var=3/5−9/16=3/80=.0375."],"When integrating a power xᵏ, increase the exponent by one and divide by the new exponent.",[
 Q("f(x)=2x on (0,1). E[X]?",2/3,"Integrate 2x².","2/3."),
 Q("For f(x)=2x on (0,1), E[X²]?",.5,"Integrate 2x³.","1/2."),
 Q("For f(x)=2x on (0,1), variance?",1/18,"1/2−(2/3)².","1/18.")
 ]),
L("5.4a","Uniform & exponential distributions","40 min","Model intervals and continuous waiting times.","dist:exponential",[
 B("Continuous uniform","X~U(a,b) has constant density 1/(b−a) within its support; probabilities are lengths divided by total length. Mean is midpoint, variance is squared length divided by twelve.","f(x)=1/(b−a); μ=(a+b)/2; σ²=(b−a)²/12"),
 B("Exponential parameterization","STAT 230 uses scale θ>0, the mean waiting time, not rate. With rate λ=1/θ, a Poisson process waiting time is Exp(θ). The density is (1/θ)e^(−x/θ) for x>0.","F(x)=1−e^(−x/θ); P(X>x)=e^(−x/θ); μ=θ; σ²=θ²"),
 B("Memorylessness","Conditional on surviving s time units, the additional waiting time has the original exponential distribution: survival ratios cancel. For a non-exponential lifetime this generally fails.","P(X>s+t | X>s)=P(X>t)"),
 B("MGFs","Uniform M(t)=(eᵇᵗ−eᵃᵗ)/[(b−a)t] for t≠0; M(0)=1. Exponential M(t)=1/(1−θt), t<1/θ. These follow by integrating the density multiplied by eᵗˣ.")
 ],["Mean wait is 5 minutes (exponential). P(wait between 2 and 6 minutes)?","S(2)−S(6)=e^(−.4)−e^(−1.2)≈.3691."],"The course's Exp(θ) parameter is scale; other texts often use rate λ instead.",[
 Q("X~U(2,10). P(X<4)?",.25,"Interval length 2 out of 8.","2/8=.25."),
 Q("X~Exp(4) using scale. Var(X)?",16,"Square the mean scale.","4²=16."),
 Q("X~Exp(5). P(X>10)?",Math.exp(-2),"Survival e^(−x/θ).","e⁻²≈.1353."),
 Q("Mean exponential wait 4. Given already waited 8, probability wait 4 more or longer?",Math.exp(-1),"Memorylessness.","e⁻¹≈.3679.")
 ]),
L("5.4b","Normal distribution & standardization","45 min","Compute normal areas, tails, quantiles and affine transformations.","dist:normal",[
 B("Normal model","X~N(μ,σ²) has a bell-shaped symmetric density over the real line, centered at μ with standard deviation σ>0. μ shifts the distribution; σ changes the spread.","f(x)=exp(−(x−μ)²/(2σ²))/(σ√(2π)); M(t)=exp(μt+σ²t²/2)"),
 B("Standardize","Z=(X−μ)/σ is standard normal N(0,1). Φ(z)=P(Z≤z). Convert raw thresholds to z-scores before consulting a table or numerical CDF.","P(a<X≤b)=Φ((b−μ)/σ)−Φ((a−μ)/σ)"),
 B("Tails and symmetry","Φ(−z)=1−Φ(z). A two-sided symmetric tail P(|Z|>z)=2(1−Φ(z)) for z≥0. To find a quantile, first get zₚ from Φ, then xₚ=μ+σzₚ."),
 B("Independent normal sums","Linear combinations of independent normals are normal; means combine linearly and variances by squared coefficients. Do not assume arbitrary dependent normal marginals have a jointly normal distribution.")
 ],["X~N(80,100). Find P(X>95).","σ=√100=10. z=(95−80)/10=1.5. Right tail 1−Φ(1.5)≈1−.9332=.0668."],"The second parameter of N(μ,σ²) is variance, not standard deviation.",[
 Q("X~N(10,16). z-score at 18?",2,"σ=4.","(18−10)/4=2."),
 Q("X~N(20,25). Median?",20,"Normal is symmetric.","μ=20."),
 Q("P(Z>1.96) approximately?",.025,"Use standard normal right tail.","1−.975≈.025."),
 Q("Independent normal X,Y with variances 4,9. Var(2X+Y)?",25,"Square coefficients.","4×4+9=25.")
 ]),
L("5.5","Central limit theorem & normal approximation","55 min","Approximate sums and sample means; distinguish LLN and CLT.","clt",[
 B("The central limit theorem","For iid variables with finite mean μ and positive finite variance σ², the standardized sum converges in distribution to N(0,1). This is a statement about sums or means, not the distribution of each observation.","(ΣXᵢ−nμ)/(σ√n) → N(0,1)"),
 B("Mean and sum","Approximate Sₙ~N(nμ,nσ²), or X̄~N(μ,σ²/n), for sufficiently large n. Strong skew or rare events can require more observations; no universal sample-size guarantee exists."),
 B("Normal approximation to binomial","Bin(n,p) is a sum of independent Bernoulli variables. Check both np and n(1−p) are reasonably large. Use a continuity correction when approximating integer events: P(X≤k)≈P(Y≤k+.5), P(X≥k)≈P(Y≥k−.5)."),
 B("LLN vs CLT","LLN: X̄ approaches μ. CLT: the scaled fluctuations of X̄ around μ approach a normal shape. The sampling distribution gets narrower as n grows, yet the raw data distribution stays the same."),
 B("Exam workflow","Identify whether the problem asks for Sₙ, X̄, an exact distribution, or an approximation. Compute the correct mean and variance, apply a half-unit correction only for discrete counts, standardize, and explicitly label approximate answers.")
 ],["100 independent task durations each have mean 12 and SD 4. Approximate P(average exceeds 12.8).","X̄ has mean 12 and SD 4/10=.4. z=(12.8−12)/.4=2. The CLT gives right tail ≈.0228."],"Use σ/√n for the mean, σ√n for the sum, and σ for an individual observation.",[
 Q("n=64 iid variables, mean 5, variance 16. SD of sample mean?",.5,"4/√64.","4/8=.5."),
 Q("n=64 iid variables each have mean 5 and variance 16. E[sum]?",320,"nμ.","64×5=320."),
 Q("Normal approximation to P(Bin(n,p)≤30) uses which cutoff?",30.5,"Include half the unit above 30.","30.5."),
 Q("CLT says which quantity becomes approximately normal?","Standardized sum","The underlying samples need not be normal.","Standardized sums (and means) converge in distribution.",["Each individual observation","Standardized sum","Sample variance"])
 ])
];
window.REFERENCES=[
 ["Course scope","Waterloo STAT 230 – Probability, Fall 2026 course material (user supplied). Lessons are independently written; private lecture notes, exams and question banks are not hosted."],
 ["Official calendar","https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses"],
 ["Open probability textbook","https://www.probabilitycourse.com/"],
 ["OpenStax – Introductory Statistics","https://openstax.org/details/books/introductory-statistics-2e"],
 ["Seeing Theory (visual probability)","https://seeing-theory.brown.edu/"]
];
/* Additional transfer questions, written to target multi-step reasoning and common exam traps. */
const extra={
"1.1":[Q("A fair coin is tossed three times. Probability of exactly two heads?",3/8,"Count HHT, HTH and THH.","3 equally likely outcomes out of 8."),
 Q("Two fair independent dice are rolled. P(sum=7)?",1/6,"Use ordered pairs, not equally likely sums.","(1,6),(2,5),(3,4),(4,3),(5,2),(6,1): 6/36.")],
"1.2":[Q("A weighted die assigns 2/7 to face 6 and 1/7 to each other face. P(even)?",4/7,"Add masses at 2,4,6.","1/7+1/7+2/7=4/7."),
 Q("If A and B partition S, P(A)=.27. P(B)?",.73,"They are disjoint and exhaustive.","1−.27=.73.")],
"1.3":[Q("A playlist of 4 distinct songs is ordered from 7 tracks. Exactly one of the first two positions must be a particular track. How many playlists?",240,"Choose which of the first two slots holds the track, then permute 3 of remaining 6.","2×6×5×4=240."),
 Q("A 5-card hand from 10 red and 8 blue cards has at least 1 blue. How many such hands?",8316,"Use complement, all hands minus all-red hands.","C(18,5)−C(10,5)=8568−252=8316.")],
"2.1":[Q("P(A∪B)=.9, P(A∩B)=.2. P(exactly one)?",.7,"Subtract the overlap from the union.",".9−.2=.7."),
 Q("If P(A)=.6, P(B)=.5 and P(A∩B)=.25, P(Aᶜ∩B)?",.25,"Only B, not A.","P(B)−P(A∩B)=.25.")],
"2.2":[Q("P(A)=.4, P(B)=.5, P(A∪B)=.7. Find P(A∩B).",.2,"Rearrange addition rule.",".4+.5−.7=.2."),
 Q("P(A∪B)=.8. Find P(Aᶜ∩Bᶜ).",.2,"De Morgan + complement.","1−.8=.2.")],
"2.3":[Q("Choose two cards from a 10-card deck with 4 red, without replacement. P(both red)?",2/15,"Second draw conditioned on first.","(4/10)(3/9)=2/15."),
 Q("Independent A,B with P(A)=.5, P(B)=.7. P(Aᶜ∩B)?",.35,"Complements preserve independence.",".5×.7=.35.")],
"2.4":[Q("Prior P(A)=.4; P(E|A)=.75, P(E|Aᶜ)=.25. P(A|E)?",2/3,"True branch .3, false branch .15.",".3/.45=2/3."),
 Q("P(C|A∩B)=.4, P(B|A)=.5, P(A)=.2. P(A∩B∩C)?",.04,"Multiply conditional probabilities along one path.",".2×.5×.4=.04.")],
"3.1":[Q("P(X=−1)=.2, P(X=3)=.5, P(X=10)=.3. F(2)?",.2,"Only −1 is at most 2.","F(2)=.2."),
 Q("For integer X, F(4)=.85, F(1)=.2. P(2≤X≤4)?",.65,"Subtract F(1).",".85−.2=.65.")],
"3.2":[Q("X is uniform over {−2,−1,0,1,2}. P(|X|≥1)?",.8,"All except 0.","4/5=.8."),
 Q("X has pmf .2,.3,.5 at 0,1,2. If Y=I(X≥1), P(Y=1)?",.8,"Add probabilities at 1 and 2.",".3+.5=.8.")],
"3.3":[Q("X has equal mass at 1,3,5. Var(X)?",8/3,"Use squared deviations around μ=3.","(4+0+4)/3=8/3."),
 Q("100 possibly dependent customers each buy with probability .2. Expected number of purchases?",20,"Linearity does not require independence.","100×.2=20.")],
"3.4":[Q("Mₓ(t)=e³ᵗ. Find Var(X).",0,"This is the MGF of a constant.","M′(0)=3, M″(0)=9, variance 0."),
 Q("X,Y independent with Mₓ(t)=Mᵧ(t)=.5+.5eᵗ. P(X+Y=1)?",.5,"Multiply MGFs and read coefficient of eᵗ.","(.5+.5eᵗ)²=.25+.5eᵗ+.25e²ᵗ.")],
"3.5a":[Q("X~Bin(5,.4). P(X≤1)?",.6**5+5*.4*.6**4,"Add mass at zero and one.","(.6)⁵+5(.4)(.6)⁴=.33696."),
 Q("Independent X~Bin(3,.4), Y~Bin(7,.4). P(X+Y=0)?",.6**10,"All ten trials fail.","(.6)¹⁰≈.00605.")],
"3.5b":[Q("N=15, r=5, n=3. P(no successes)?",120/455,"Choose all 3 from 10 failures.","C(10,3)/C(15,3)=120/455."),
 Q("HG(10,5,10): Var(X)?",0,"Sampling whole population.","Exactly 5 successes always.")],
"3.5c":[Q("Geo(.4), probability of exactly 3 failures?",.4*.6**3,"Three failures then success.","(.6)³(.4)=.0864."),
 Q("NB(2,.5), probability of exactly 2 failures?",3/16,"Final trial success; earlier 3 contain one success.","C(3,1)(.5)⁴=3/16.")],
"3.5d":[Q("X~Poi(1.5). P(X≥1)?",1-Math.exp(-1.5),"Complement X=0.","1−e^(−1.5)≈.77687."),
 Q("Independent Poisson counts of means 2 and 3. Given no counts in first, probability at most one in second?",4*Math.exp(-3),"Disjoint independent counts; sum probabilities 0 and 1.","e⁻³(1+3)=4e⁻³.")],
"4.1":[Q("Joint table [[.12,.18],[.28,.42]]. Are the coordinates independent?","Yes","Check that all four products match.","Row totals .3,.7; column totals .4,.6; products give the four cells.",["Yes","No"]),
 Q("Joint table [[.2,.1],[.4,.3]]. P(X+Y=1)?",.5,"Use off-diagonal cells.","P(0,1)+P(1,0)=.1+.4=.5.")],
"4.2":[Q("4 trials with p=(.25,.25,.5). P(no category C)?",.5**4,"Combine A and B into one category.","(.25+.25)⁴=.0625."),
 Q("MN(8;.25,.25,.5). Var(X₁+X₂)?",2,"Combined count is Bin(8,.5).","8(.5)(.5)=2.")],
"4.3":[Q("X=0 or 1, both equally likely; Y=1−X. Correlation?",-1,"An exact negative affine relationship.","ρ=−1."),
 Q("Cov(X,Y)=4. Cov(−2X+3, 3Y−7)?",-24,"Covariance is bilinear; constants vanish.","−2×3×4=−24.")],
"4.4":[Q("Independent Pois(2)+Pois(3). P(sum=0)?",Math.exp(-5),"Sum is Pois(5).","e⁻⁵≈.006738."),
 Q("X,Y iid variance 4. Var((X+Y)/2)?",2,"Each coefficient is 1/2.","(1/4)4+(1/4)4=2.")],
"4.5":[Q("A distribution has SD 4. Chebyshev guarantees at least what probability within 12 of its mean?",8/9,"Bound exterior tail by 1/9.","1−16/144=8/9."),
 Q("For iid variables of variance 9, what minimum integer n makes Chebyshev's bound for |X̄−μ|≥1 at most .05?",180,"Solve 9/n≤.05.","n≥180.")],
"4.6":[Q("P(Y=0)=.5, E[X|Y=0]=1, E[X|Y=1]=9, and within-group variances both 2. Var(X)?",18,"Between-group conditional means have variance 16.","2+16=18."),
 Q("Independent X~Poi(1),Y~Poi(3), given X+Y=4. P(X=0)?",.75**4,"Conditional binomial with p=1/4.","(.75)⁴=.31640625.")],
"5.1":[Q("f(x)=cx² for 0<x<2. Find c.",3/8,"Integrate power over support.","c·8/3=1."),
 Q("F(x)=x³ on [0,1]. Median?",Math.cbrt(.5),"Solve q³=.5.","q≈.79370.")],
"5.2":[Q("X~U(−1,1), Y=X². P(Y≤.25)?",.5,"X lies between −.5 and .5.","Length 1 / total 2=.5."),
 Q("X~U(0,2), Y=3X−1. Mean of Y?",2,"E[X]=1; apply linearity.","3(1)−1=2.")],
"5.3":[Q("X~U(0,2). E[X³]?",2,"Integral ∫₀²x³/2 dx.","(16/4)/2=2."),
 Q("f(x)=4x³ on (0,1). E[X]?",.8,"Integrate 4x⁴.","4/5=.8.")],
"5.4a":[Q("X~Exp(2). Median?",2*Math.log(2),"Solve 1−e^(−m/2)=.5.","m=2 ln 2≈1.3863."),
 Q("X~U(−2,4). Var(X)?",3,"Width 6, square /12.","36/12=3.")],
"5.4b":[Q("X~N(10,4). 97.5th percentile approximately?",13.92,"z≈1.96, σ=2.","10+1.96×2=13.92."),
 Q("Independent N(1,4) and N(3,9). Mean of X−Y?",-2,"Subtract means.","1−3=−2.")],
"5.5":[Q("n=400 iid with mean .3 and variance .21. For the sum, what normal approximation mean?",120,"nμ.","400×.3=120."),
 Q("Approximate P(Bin(100,.5)≥60) using a normal model with continuity correction. (Round to 3 decimals.)",.02871656,"Mean 50, SD 5, threshold 59.5.","z=1.9, right tail≈.0287.")]
};
window.LESSONS.forEach(l=>{if(extra[l.id])l.qs.push(...extra[l.id])});
