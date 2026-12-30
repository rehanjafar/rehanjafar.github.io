/* Original curriculum; official scope links are in SOURCES. No copied assignments. */
window.SOURCES = [
 ["Waterloo CS 136 homepage","https://student.cs.uwaterloo.ca/~cs136/current/","Current public course description; exact term materials are on UW Online."],
 ["Waterloo CS 136 handbook","https://student.cs.uwaterloo.ca/~cs136/136-handbook","Historical detailed outline: C, memory, efficiency, linked structures, and data abstraction."],
 ["Waterloo academic calendar (archived 2023–24)","https://ucalendar.uwaterloo.ca/2324/COURSE/course-CS.html","Official course and CS 136L descriptions, including sorting, stacks, queues and trees."],
 ["Winter 2024 instructor module: arrays","https://cs.uwaterloo.ca/~cjmorlan/cs136/module-5.pdf","Historical topic corroboration: arrays and their relationship to pointers."],
 ["Winter 2024 instructor module: algorithms","https://cs.uwaterloo.ca/~cjmorlan/cs136/module-7.pdf","Historical topic corroboration: algorithm design and sorting."],
 ["Winter 2024 instructor module: dynamic memory","https://cs.uwaterloo.ca/~cjmorlan/cs136/module-9.pdf","Historical topic corroboration: dynamic memory and ADTs."],
 ["UW Online course access","https://student.cs.uwaterloo.ca/~cs136/current/software.shtml","How enrolled students reach the term's official instructional material."],
 ["ISO C working draft N1570 (C11)","https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf","Normative-style reference for language semantics; not a beginner textbook."],
 ["How to Design Programs","https://htdp.org/","Free design-recipe and recursion reference for revisiting CS 135-style functional thinking."],
 ["CS 136L homepage","https://student.cs.uwaterloo.ca/~cs136L/","Separate companion tools course; the workflow lesson here is a bridge, not its full curriculum."]
];
window.MODULES = [
 {id:"01",title:"C foundations",desc:"Translate functional thinking into C. Design, types, expressions, contracts, I/O, mutation and control flow.",hours:"3–5 h"},
 {id:"02",title:"Memory & data",desc:"Understand scope, stack frames, pointers, aliasing, arrays, strings and records.",hours:"5–8 h"},
 {id:"03",title:"Algorithm analysis",desc:"Prove correctness, count work, search and sort, compare time and space.",hours:"5–8 h"},
 {id:"04",title:"Dynamic memory",desc:"Allocate, resize, own and release storage. Build linked data structures.",hours:"5–8 h"},
 {id:"05",title:"Abstract data types",desc:"Separate interface from implementation; implement stacks, queues, trees and tables.",hours:"5–8 h"},
 {id:"06",title:"Integration & exam craft",desc:"Test, debug, combine techniques and reason through unfamiliar problems.",hours:"3–5 h"}
];
const B=(h,p)=>({h,p});
const Q=(q,choices,a,why,hint)=>({q,choices,a,why,hint});
const C=(prompt,starter,hints,tests,solution)=>({prompt,starter,hints,tests,solution});
const L=(id,module,title,time,goal,blocks,code,walk,trap,lab,qs,challenge)=>({id,module,title,time,goal,blocks,code,walk,trap,lab,qs,challenge});
window.LESSONS=[
L("design","01","From CS 135 to C",35,"Use the design recipe, contracts, examples and tests before implementing a function.",[
B("A new execution model","Racket expressions emphasize evaluating values and often avoid mutable state. C executes statements and expressions within functions; a program may update stored values or perform input and output. Reason about both the returned value and the changes made while obtaining it."),
B("A design recipe that survives the language switch","Write a purpose, contract (input types, output type and preconditions), examples, implementation and tests. A function should do one job. State whether it changes anything outside itself; a client should not have to reverse engineer hidden effects."),
B("Types, syntax and tests","C has static types. Declare an integer with int, a truth value with bool (from stdbool.h in C99/C11), and a function by giving its return type and parameter list. Returning from main with 0 signals normal success. An assertion is a developer check, not general user-input validation; it may be disabled by NDEBUG."),
B("A trace is a proof attempt","Follow the call from main; bind parameters, choose branches and calculate the return. Use examples that hit each branch and boundaries, not just the happy path.")
],`#include <assert.h>
#include <stdbool.h>

bool in_range(int x, int lo, int hi) {
    return lo <= x && x <= hi;
}

int main(void) {
    assert(in_range(4, 2, 6));
    assert(in_range(2, 2, 6));
    assert(!in_range(7, 2, 6));
    return 0;
}`,["in_range receives three integer values, not variables from main.","For (4,2,6), both comparisons are true, so && produces true.","A boundary test at x=2 ensures the inclusive lower condition is correct.","No output means the assertions passed; an assertion failure normally aborts."],"C's chained comparison 2 <= x <= 6 is not a range check. Use two comparisons joined by &&.","trace",[
Q("Which is a good function contract?",["Describe only its name","State inputs, output and preconditions","List every internal variable"],1,"The contract tells the client what must hold and what is promised.","Think of a client that has never seen the implementation."),
Q("What does in_range(6,2,6) return?",["false","6","true"],2,"Both bounds are inclusive.","Evaluate each comparison separately.")
],C("Write bool is_multiple(int x, int d). Precondition: d > 0. Return whether d divides x.",`bool is_multiple(int x, int d) {
    // your code
}`,["Divisibility means zero remainder.","Use the % operator and a comparison; no branch is required."],["is_multiple(12,3) → true","is_multiple(13,3) → false","is_multiple(0,7) → true","is_multiple(-8,4) → true"],`bool is_multiple(int x, int d) {
    return x % d == 0;
}`)),
L("types","01","Types, expressions & integer math",40,"Predict C arithmetic, comparison, conversion and short-circuit results.",[
B("Values and representation","A variable associates a type with an object that can hold a value. An int stores a bounded signed integer, not arbitrary precision. Its exact range depends on the implementation; see INT_MIN and INT_MAX in limits.h. Double is a floating-point type and may approximate real values."),
B("Integer division and remainder","When both operands are integers, / discards the fractional part toward zero. The identity a = (a/b)*b + a%b holds for representable results with a nonzero divisor. The remainder has the sign of a when nonzero. Converting after integer division cannot recover the fraction."),
B("Operators and short-circuiting","= assigns; == compares. !, && and || implement Boolean logic. For &&, C evaluates the left operand and skips the right if left is false. For ||, the right is skipped if left is true. This can safely guard division by zero or a null dereference."),
B("Overflow and portability","Signed integer overflow and divide-by-zero are undefined behavior, not a defined wraparound. Unsigned arithmetic wraps modulo 2^N. Do not confuse a classroom memory example with the size of int on every machine. Prefer parentheses to ambiguous readability.")
],`#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int a = 7, b = 3;
    printf("%d %d\\n", a / b, a % b);
    printf("%.2f\\n", (double)a / b);
    bool safe = b != 0 && a / b > 1;
    printf("%d\\n", safe);
    return 0;
}`,["a/b is 2 and a%b is 1.","Casting a before division changes the operation to floating-point; approximately 2.33 prints.","b != 0 is true, so the second operand of && evaluates.","With b=0, the short-circuit expression is safe but the earlier division would not be."],"Use (double)a/b, not (double)(a/b), when you need a fractional result.","arithmetic",[
Q("What is -7 / 3 in modern C?",["-3","-2","-2.333…"],1,"Integer division truncates toward zero.","Do not round toward negative infinity."),
Q("Which expression prevents a zero divisor?",["a/b > 0 && b != 0","a/b > 0 || b == 0","b != 0 && a/b > 0"],2,"The nonzero check runs first; && skips the division when false.","Which condition must hold before division?")
],C("Return the number of full hours left in m minutes after subtracting one day when m >= 1440. Precondition: 0 <= m < 2880.",`int remaining_hours(int m) {
    // your code
}`,["Use remainder to keep the within-day minutes.","There are 1440 minutes per day and 60 minutes per hour."],["remaining_hours(59) → 0","remaining_hours(1439) → 23","remaining_hours(1500) → 1"],`int remaining_hours(int m) {
    return (m % 1440) / 60;
}`)),
L("io","01","Input, output & state",40,"Write safe simple input loops and reason about deterministic side effects.",[
B("Printing versus returning","printf writes characters to stdout; return hands a value back to the caller. A printed answer is not a returned value. Format specifiers must agree with argument types: %d for int, %f for double in printf, %c for a character."),
B("Reading input","scanf has to know where to write. For an int, pass &n to %d. These examples assume integer tokens are representable as int; robust untrusted numeric input needs a bounded text read and checked conversion such as strtol. Check scanf’s result before using n: one successful conversion returns 1; EOF before a conversion returns EOF; invalid input can return 0. Never assume a read succeeded."),
B("Mutable state","Each assignment updates an object's stored value. Track old and new state at each statement, and decide which changes are visible to the caller. Avoid hidden global state by using local variables or explicit state objects. In Racket, mutation similarly changes the state associated with a binding or mutable data."),
B("A loop over successfully read integers","The loop condition can combine input and validation. Scanning until failure avoids using an uninitialized value; if recovering from malformed input, discard or consume the invalid characters instead of repeating the same failing scanf indefinitely.")
],`#include <stdio.h>

int main(void) {
    int x = 0;
    int count = 0;
    while (scanf("%d", &x) == 1 && x >= 0) {
        printf("accepted %d\\n", x);
        ++count;
    }
    printf("count: %d\\n", count);
    return 0;
}`,["Given input 4 9 -1, each successful conversion stores a new x.","4 and 9 satisfy x>=0, incrementing count twice.","-1 is consumed, fails the condition, and stops.","If input is invalid, the scanf result is not 1, so x>=0 is skipped."],"EOF is an input status; it is not always a character and is not the same as zero.","input",[
Q("What does scanf(\"%d\", &x) return on successfully reading one integer?",["The integer","1","&x"],1,"The return is the number of assigned input items, not the input value.","The integer is written through &x."),
Q("What is count after inputs 5 -2 7 in the example?",["0","1","2"],1,"The negative sentinel stops the loop before counting it; 7 is not processed.","Trace one successful loop iteration.")
],C("Write a function count_positive that reads integers until scanf fails or receives 0. Count only values > 0. Assume any integer tokens are representable as int and the number of positive inputs does not exceed INT_MAX.",`int count_positive(void) {
    // your code; include <stdio.h> in your test program
}`,["Use while (scanf(\"%d\", &x) == 1 && x != 0).","Increment a local count only if x > 0."],["Input: 3 -4 7 0 → 2","Input: 0 → 0","Input: 5 then EOF → 1"],`int count_positive(void) {
    int x = 0, count = 0;
    while (scanf("%d", &x) == 1 && x != 0) {
        if (x > 0) ++count;
    }
    return count;
}`)),
L("loops","01","Loops, mutation & invariants",45,"Translate recursion to iteration and justify loop correctness and termination.",[
B("while and for","while tests its condition before every iteration. for has initialization, test and update; the body executes only while the test holds. A do-while executes at least once. Scope a loop index where it is needed."),
B("Loop invariants","An invariant is a proposition that is true on entry to the loop test. Prove it initially; show every iteration preserves it; combine it with the false condition to prove the postcondition. A separate decreasing measure establishes termination."),
B("Accumulator recursion and loops","An accumulator summarizes the work done so far. A loop can mutate an accumulator and a counter instead of allocating one stack frame per recursive call. C does not guarantee tail-call optimization."),
B("Boundary mistakes","For n elements indexed [0,n), i < n is usually right. i <= n visits one too many. Choose a start, stop and stride based on the invariant instead of guessing. Never read an uninitialized accumulator.")
],`// Sum integers from 1 through n (n >= 0; sum fits int).
int sum_to(int n) {
    int total = 0;
    for (int i = 1; i <= n; ++i) {
        total += i;
    }
    return total;
}`,["Invariant before each condition: total = sum of 1 through i-1.","Initially i=1 and total=0, the empty sum.","Adding i then incrementing i preserves the invariant.","On exit i=n+1, so total is the desired sum; n-i+1 decreased each iteration."],"Do not require the invariant to hold at an arbitrary statement in the body; specify the program point.","loop",[
Q("How many times does for(int i=0; i<8; ++i) execute its body?",["7","8","9"],1,"Its indices are 0 through 7.","List the first and last valid indices."),
Q("Before the test of sum_to's loop, total equals…",["sum 1..i","sum 1..i-1","always n"],1,"i has not yet been added.","What has already happened before the next iteration?")
],C("Write int count_even(int lo, int hi) for an inclusive interval, assuming 0 <= lo <= hi < INT_MAX.",`int count_even(int lo, int hi) {
    // your code
}`,["Maintain a count of the even numbers you have already visited.","Use i % 2 == 0. Think about lo == hi."],["count_even(1,5) → 2","count_even(4,4) → 1","count_even(0,0) → 1"],`int count_even(int lo, int hi) {
    int count = 0;
    for (int i = lo; i <= hi; ++i) {
        if (i % 2 == 0) ++count;
    }
    return count;
}`)),
L("recursion","02","Recursion & the call stack",50,"Trace recursive calls, return values, stack frames and base cases.",[
B("Every call gets its own parameters","A typical C implementation keeps active call information in a stack frame: parameters, local objects and return bookkeeping. This is an explanatory model, not a promise about exact addresses or optimization. A recursive call executes the same function with a new set of parameters."),
B("Design by smaller instances","Define a base case returning a result without recursion. Choose one smaller instance leading toward that base. Combine the smaller result to obtain the current result. On structural data, recurse through the parts; on numbers, show the input shrinks."),
B("Unwinding the stack","A return ends the current activation, passes a value to the caller and resumes there. If a function computes n + f(n-1), each pending n is stored in its own activation until the return value becomes available."),
B("Stack space vs total calls","The total number of calls determines a large part of work; the maximum number active at once determines peak stack depth. C recursion may overflow the available stack even with valid logic. Tail recursion can be transformed into a loop, but optimization is not guaranteed.")
],`int triangular(int n) { // n >= 0; result fits int
    if (n == 0) return 0;
    return n + triangular(n - 1);
}`,["triangular(3) waits for triangular(2), then for triangular(1), then triangular(0).","The base call returns 0; triangular(1) returns 1.","triangular(2) returns 3; the original call returns 6.","There are n+1 calls and n+1 active frames at maximum in this model."],"A missing base case or recursive input that does not approach it can exhaust the call stack.","recursion",[
Q("What does triangular(4) return?",["4","6","10"],2,"4+3+2+1+0 = 10.","Compute the result of triangular(3) first."),
Q("Without tail-call optimization, recursion depth of triangular(n) is…",["O(1)","Θ(n)","Θ(n²)"],1,"One frame for each integer n through 0.","Count simultaneous pending calls, not arithmetic operations.")
],C("Write unsigned digit_sum(unsigned n), returning the sum of the decimal digits.",`unsigned digit_sum(unsigned n) {
    // your code
}`,["The last digit is n % 10.","The remaining digits form n / 10. Use n==0 as the base case."],["digit_sum(0) → 0","digit_sum(1203) → 6","digit_sum(999) → 27"],`unsigned digit_sum(unsigned n) {
    if (n == 0) return 0;
    return n % 10 + digit_sum(n / 10);
}`)),
L("memory","02","Objects, scope & lifetime",40,"Distinguish visibility from lifetime, automatic storage, static storage and heap allocation.",[
B("Objects and addresses","Objects occupy storage and have a type, representation and lifetime. An address identifies an object while its lifetime continues. Conceptual hexadecimal memory maps are useful; actual layout, alignment and byte sizes vary."),
B("Scope is about names","A local name is visible within its lexical block. A nested block can shadow an outer name. The inner declaration creates a different object. Once the block exits, its name is not available. A global identifier may have broader scope, while static functions or variables can provide internal linkage."),
B("Storage duration is about existence","An ordinary local object normally has automatic duration: its lifetime ends when the enclosing block ends. File-scope objects and local variables declared static have static duration across the program. Allocated objects live until freed; an automatic pointer variable may refer to such an object."),
B("Never return a local object's address","Returning &local produces a pointer to an object whose lifetime has ended. Returning an integer value copies it and is safe. Automatic objects without initialization can have indeterminate values. Avoid reading them.")
],`#include <stdio.h>
int next_ticket(void) {
    static int counter = 100; // initialized once
    ++counter;
    return counter;
}
int main(void) {
    int n = next_ticket();
    { int n = 5; printf("%d\\n", n); }
    printf("%d\\n", n);
    printf("%d\\n", next_ticket());
    return 0;
}`,["next_ticket returns 101 on the first call; the outer n holds 101.","Inside the block, a distinct n holds 5 and prints 5.","After the block, outer n still holds 101.","The static counter still holds 101, so the second call returns 102."],"A pointer can outlive the object it used to point at. Its non-null value does not imply validity.","pointer",[
Q("A local static int retains its value…",["Only until the next return","Throughout the program","Only inside recursive calls"],1,"Static storage duration lasts for the entire execution.","Distinguish storage duration from block scope."),
Q("Which action is invalid?",["Returning a copy of a local int","Returning a pointer to a local automatic int and dereferencing later","Returning a pointer to a live allocated object"],1,"The automatic object's lifetime ends when the function returns.","Would the object still exist in the caller?")
],C("Write int next_id(void), first call returns 0, then 1, then 2, assuming no overflow.",`int next_id(void) {
    // your code
}`,["A normal local variable initializes on each call.","A static local object retains its value; post-increment returns the old value."],["First call → 0","Second call → 1","Third call → 2"],`int next_id(void) {
    static int id = 0;
    return id++;
}`)),
L("pointers","02","Pointers, addresses & aliasing",55,"Trace & and * correctly, explain pass-by-value, and mutate through a valid pointer.",[
B("What a pointer stores","int *p declares p as a pointer to int. &x takes x's address; *p designates the int object at the address currently stored in p. p itself is an object with its own address. A null pointer points to no object and cannot be dereferenced."),
B("C passes arguments by value","A function receives a copy of the argument. f(x) cannot assign the caller's x by reassigning its local parameter. But f(&x) copies an address; assigning *p updates the caller's object if the pointer is valid and points to modifiable storage."),
B("Aliasing","Two pointers can refer to the same object. Mutating through one makes the changed stored value visible through the other. Reassigning one pointer changes its address value, not its former pointee or the other pointer."),
B("Const and safety","const int *p prevents mutation through p, though the underlying object may be mutable through another alias. int *const p prevents reassigning p. Initialize pointers, dereference only valid live objects, and use the correct pointed-to type. Multiple declarations such as int *p, q create a pointer p and an integer q.")
],`void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}
int main(void) {
    int x = 4, y = 9;
    int *p = &x;
    swap(p, &y);
    return 0;
}`,["p stores the address of x, not the number 4.","swap gets copies of the two addresses.","tmp copies x's old value, *a=*b changes x to 9.","*b=tmp changes y to 4. p still points at x."],"Dereferencing NULL, an uninitialized pointer, or a dangling pointer is undefined behavior.","pointer",[
Q("int x=2; int *p=&x; *p=7; What is x?",["2","7","Address of p"],1,"An assignment through p changes x.","*p refers to the object, not the pointer variable."),
Q("If p and q both point to x, then p=&y; what does q point to?",["y","x","Neither"],1,"Assigning p copies a new address into p and does not change q.","Only one pointer was reassigned."),
Q("Does passing an int * parameter mean C uses pass-by-reference?",["Yes","No, the address is still passed by value"],1,"The copied pointer may refer to caller storage; the argument mechanism remains value copying.","Could reassigning the local pointer change the caller's pointer?")
],C("Write void order_pair(int *a,int *b) to ensure *a <= *b. Require valid pointers to writable ints; allow aliasing.",`void order_pair(int *a, int *b) {
    // your code
}`,["Compare the pointed-to values.","When the first is larger, exchange them using a temporary."],["a=9,b=3 → 3,9","a=2,b=7 → 2,7","Both pointers same object → unchanged"],`void order_pair(int *a, int *b) {
    if (*a > *b) {
        int t = *a;
        *a = *b;
        *b = t;
    }
}`)),
L("arrays","02","Arrays, indexing & pointer arithmetic",50,"Manipulate contiguous sequences without leaving valid bounds.",[
B("An array is a contiguous collection","int a[4] defines four int elements indexed 0 through 3. Elements are stored consecutively; a[i] is equivalent to *(a+i) when a is used as a pointer expression. Pointer arithmetic advances by elements, not individual bytes."),
B("Array-to-pointer conversion","In many expressions, including function arguments, an array converts to a pointer to its first element. It is still not a pointer object: sizeof a in the defining scope gives the total array size. Inside a function parameter declared int a[], it is adjusted to int *a; sizeof a there gives pointer size, not length."),
B("Length and capacity","Pass array length alongside the pointer. Use size_t when treating values as object sizes; avoid unchecked negative indices. A one-past pointer may be formed for iteration or comparison within the same array; dereferencing it is invalid."),
B("In-place mutation","A function taking non-const array elements can mutate them. Keep track of the prefix already processed and avoid overwriting an element whose old value you still need. Shifting left and shifting right demand opposite traversal directions.")
],`void reverse(int a[], int n) { // n >= 0
    for (int i = 0; i < n / 2; ++i) {
        int j = n - 1 - i;
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }
}`,["For [8,2,9,4,6], i=0 swaps a[0] and a[4].","i=1 swaps a[1] and a[3].","The middle element a[2] is already in place.","The loop stops after floor(n/2) swaps."],"The expression a[n] is out of bounds for an n-element array; even reading may cause undefined behavior.","arrays",[
Q("For int a[6], the largest valid subscript is…",["6","5","4"],1,"Indices start at zero.","Subtract one from the length."),
Q("Which gives the length inside void f(int a[])?",["sizeof a / sizeof a[0]","A separate length argument","a[0]"],1,"The function parameter is a pointer.","The sizeof array trick works only while the actual array type is available.")
],C("Write int max_value(const int a[], int n). Preconditions: n > 0, a valid for n elements.",`int max_value(const int a[], int n) {
    // your code
}`,["Start the candidate with a[0], not zero.","Sweep the remaining indices, updating when you see a greater value."],["[-5,-2,-9] → -2","[4] → 4","[1,9,2,9] → 9"],`int max_value(const int a[], int n) {
    int best = a[0];
    for (int i = 1; i < n; ++i)
        if (a[i] > best) best = a[i];
    return best;
}`)),
L("strings","02","Characters, C strings & buffers",45,"Use null termination, distinguish length from capacity and avoid buffer overruns.",[
B("A C string is an array convention","A string is a sequence of characters ending with a null character '\\0'. The terminator counts toward buffer storage but not strlen. For char s[] = \"cat\", the array holds four chars: c, a, t, terminator."),
B("Character values and literals","Single quotes create a character constant, while double quotes create a string literal with trailing null. The literal's storage must not be modified. char s[] = \"cat\" makes a writable array copy; const char *s = \"cat\" refers to the literal."),
B("Safe scans and copies","To count characters, examine until the terminator; this requires a valid terminated input. Never use an unbounded string read into a fixed buffer. fgets reads up to n-1 characters and writes a terminator on success, and may retain the newline. Capacity must include space for the terminator."),
B("Comparison and copying","Pointer == compares addresses, not text content. strcmp compares lexicographically and returns a sign, not necessarily exactly -1 or 1. Copying into a fixed buffer needs a bound check and a terminator; use caller-provided capacity contracts. A raw char array with no null terminator is not a valid C string.")
],`#include <stddef.h>
size_t my_strlen(const char *s) { // s is terminated
    size_t n = 0;
    while (s[n] != '\\0') {
        ++n;
    }
    return n;
}`,["For \"hi\", s[0]='h', then s[1]='i'.","At s[2], the comparison is false because it is '\\0'.","Function returns 2, while the minimum capacity is 3.","The read-only pointer design communicates that the function doesn't modify text."],"Never assume an arbitrary character buffer contains a terminator; a scan may walk past its allocated extent.","string",[
Q("Minimum capacity for storing \"hello\" as a C string?",["5","6","7"],1,"Five visible characters and one terminator.","Count storage slots, not visible letters."),
Q("What should compare text equality?",["a == b","strcmp(a,b)==0","&a == &b"],1,"strcmp examines characters while pointer equality checks object identity.","What is stored in a char pointer?")
],C("Write int count_char(const char *s, char c) counting occurrences of c before the terminator. Require s is a valid C string and count fits int.",`int count_char(const char *s, char c) {
    // your code
}`,["Walk until the null terminator.","Increment count when the current character matches c."],["count_char(\"banana\",'a') → 3","count_char(\"\",'x') → 0","count_char(\"cat\",'b') → 0"],`int count_char(const char *s, char c) {
    int count = 0;
    while (*s != '\\0') {
        if (*s == c) ++count;
        ++s;
    }
    return count;
}`)),
L("structs","02","Structs & structured state",45,"Model related fields, pass records by value or pointer, use dot and arrow.",[
B("Group fields into one type","struct point { int x; int y; }; defines a record layout; struct point p = {2,4}; creates a value. Field access uses p.x. Direct assignment between compatible struct objects copies the entire record value."),
B("Arrow notation","If q is a pointer to a struct, q->x means (*q).x. Parentheses matter because . binds tightly. Passing a struct by value copies its fields, but if a field is a pointer, copying that pointer does not deep-copy its pointee."),
B("Representation and invariants","Keep representation constraints explicit: a duration might require seconds between 0 and 59; a rectangle might require nonnegative width. A constructor or initialization function establishes those constraints; modifying operations preserve them."),
B("Enums and typedef","enum can name a closed set of integer constants to communicate meaningful states. typedef introduces another spelling for an existing type. Neither automatically enforces representation invariants. Use const pointers when a record is read-only.")
],`struct point { int x, y; };
// Assume both translated coordinate sums fit int.
void translate(struct point *p, int dx, int dy) {
    p->x += dx;
    p->y += dy;
}
struct point translated(struct point p, int dx, int dy) {
    p.x += dx;
    p.y += dy;
    return p;
}`,["translate(&a,3,-1) mutates the actual a through its pointer.","translated(a,3,-1) copies the fields into a local parameter; the original a is unchanged.","The returned struct includes the new coordinates.","If a struct contains a pointer field, copying the struct only copies the address."],"Use p->field for a valid struct pointer; p.field applies to a struct object itself.","pointer",[
Q("Which expression accesses x through struct point *p?",["p.x","p->x","&p.x"],1,"Arrow means (*p).x.","Is p a struct object or a pointer?"),
Q("Copying a struct that contains int *p does what?",["Always makes a new int","Copies the pointer address","Frees the old int"],1,"Struct assignment copies member values. It does not allocate pointed-to objects.","What is stored as a pointer's value?")
],C("Define struct counter with count field and write void increment(struct counter *c). Require a live writable counter and no overflow.",`struct counter { int count; };
void increment(struct counter *c) {
    // your code
}`,["The pointer identifies a caller-owned record.","Use c->count to modify its member."],["count=0 → 1","count=-2 → -1"],`void increment(struct counter *c) {
    ++c->count;
}`)),
L("complexity","03","Efficiency & asymptotic notation",55,"Count operations, compare growth rates, distinguish best/worst/average, and justify bounds.",[
B("A model of work","Choose the input size n and count primitive operations as a mathematical function of n. Exact clock time depends on machine and workload; asymptotic analysis isolates growth. For an array algorithm n usually means element count, not the value of an arbitrary element."),
B("Big-O and tight bounds","f(n) ∈ O(g(n)) if there exist constants c>0 and n₀ such that f(n)≤c g(n) for all n≥n₀. Ω gives a lower bound. Θ means both. The worst-case runtime can be Θ(n) while some inputs take Θ(1). A bound does not automatically describe a worst-case scenario unless the function analyzed is the worst case."),
B("Loop shapes","One full scan is Θ(n). Two consecutive scans are still Θ(n). Independent nested n loops take Θ(n²). A triangular nested loop has 1+2+…+n=n(n+1)/2 operations, also Θ(n²). Halving a positive size repeatedly gives Θ(log n)."),
B("Recurrences and space","T(n)=T(n−1)+Θ(1) expands n times to Θ(n); T(n)=T(n/2)+Θ(1) expands log n levels. T(n)=2T(n/2)+Θ(n) costs Θ(n log n) because each level does Θ(n) work and there are log n levels. Separate input storage, auxiliary storage and stack depth.")
],`int pairs(int n) { // small nonnegative n; count fits int
    int count = 0;
    for (int i = 0; i < n; ++i)
        for (int j = 0; j < i; ++j)
            ++count;
    return count;
}`,["At i=0 the inner loop performs zero increments.","At i=1 it performs one, then two, through n-1.","Count is n(n−1)/2. For n≥2, n²/4 ≤ count < n²/2.","So the number of increments is Θ(n²), not Θ(n)."],"Big-O is an eventual upper bound. A linear algorithm is also O(n²), but Θ(n) is the tighter description.","complexity",[
Q("A loop repeatedly divides n by 2 until n=0. Tight iteration growth?",["Θ(n)","Θ(log n)","Θ(n²)"],1,"The number of halvings is logarithmic.","What n becomes after k halvings?"),
Q("Two consecutive Θ(n) loops have combined growth…",["Θ(2ⁿ)","Θ(n²)","Θ(n)"],2,"Their costs add: 2n is a constant multiple of n.","Consecutive loops add, nested independent loops multiply."),
Q("T(n)=2T(n/2)+n, n power of 2. Tight complexity?",["Θ(n log n)","Θ(log n)","Θ(n²)"],0,"Each level totals n work and log n levels exist.","Draw the recursion tree.")
],C("Write the exact number of body executions of for(i=0;i<n;++i) for(j=i+1;j<n;++j). Then explain the asymptotic bound in a sentence.",`// exact formula and explanation (n >= 0)`,["The inner loop runs n−i−1 times.","Sum 0 through n−1; ignore only constants and lower-order terms for Θ."],["n=0 → 0","n=4 → 6","n=10 → 45"],`// n(n - 1) / 2 executions.
// Θ(n²): for n >= 2, n²/4 <= n(n-1)/2 <= n²/2.`)),
L("search","03","Linear search & binary search",50,"Build correct search algorithms with sortedness assumptions and half-open intervals.",[
B("Linear search","Check elements one at a time until the target is found or the sequence is exhausted. Works on unsorted arrays. Best-case time Θ(1), worst-case Θ(n), auxiliary space Θ(1) iteratively."),
B("Binary search","A sorted array allows you to eliminate half the unresolved interval per comparison. Maintain a half-open search range [lo, hi). Its invariant: if a matching value exists, at least one matching index remains in the interval (unless already returned)."),
B("Choose the interval update deliberately","mid = lo + (hi-lo)/2 avoids the addition overflow problem of (lo+hi)/2 for nonnegative bounded indices. If a[mid] < key, remove indices through mid by setting lo=mid+1; if a[mid] > key, set hi=mid. Return the found index or -1."),
B("Variants and complexity","Each failed comparison shrinks the range to at most about half. Worst-case Θ(log n), space Θ(1) iteratively. Duplicate values may return any matching index unless the contract requires the first or last. To find the first index where a[i]≥key, never return immediately on equality; tighten hi instead.")
],`int binary_search(const int a[], int n, int key) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == key) return mid;
        if (a[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return -1;
}`,["For [1,4,7,12,18,23,31], search for 23 in [0,7).","mid=3, a[3]=12 <23, so lo=4.","mid=5, a[5]=23, return index 5.","If lo becomes equal to hi, the invariant implies no matching index remains."],"Using binary search on an unsorted array can miss existing targets; sorting first has its own cost.","binary",[
Q("What is the required precondition for ordinary binary search?",["All values distinct","Sorted ascending values","n is a power of two"],1,"Order is what justifies discarding half the candidates.","Does the algorithm need distinct values?"),
Q("lo=2, hi=8 exclusive. mid = ?",["4","5","6"],1,"2+(8−2)/2=5.","Use integer division on hi-lo."),
Q("If a[mid] < key, new lo?",["mid","mid+1","mid-1"],1,"mid and everything to its left cannot match.","Setting lo=mid may fail to shrink a single-element interval.")
],C("Implement lower_bound: return the first index i for which a[i]>=key, or n if none. a is sorted.",`int lower_bound(const int a[], int n, int key) {
    // your code
}`,["Use [lo,hi) and keep possible first index in the search bounds.","If a[mid] < key advance lo. Otherwise tighten hi, even when equal."],["[1,2,2,2,5], key 2 → 1","[1,2,5], key 9 → 3","[], any key → 0"],`int lower_bound(const int a[], int n, int key) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi-lo)/2;
        if (a[mid] < key) lo = mid+1;
        else hi = mid;
    }
    return lo;
}`)),
L("sort-simple","03","Selection, insertion & bubble sort",60,"Trace elementary sorts, prove their invariants, and compare stability and adaptivity.",[
B("What sorting promises","The output is nondecreasing and a permutation of the input multisets; losing duplicates is not sorting. For records with equal keys, a stable sort preserves their original relative order."),
B("Selection sort","Find the smallest element in the unsorted suffix and exchange it with the first suffix element. The prefix is in final sorted position. Every run makes Θ(n²) comparisons, with O(n) swaps. Ordinary swap-based selection is not stable."),
B("Insertion sort","Maintain a sorted prefix. Save the next value, shift larger prefix values one place to the right, insert the saved value into the resulting gap. Best Θ(n) for already sorted input, worst Θ(n²) for reverse-distinct input, O(1) auxiliary space. Shifting only strictly greater keys preserves stability."),
B("Bubble sort","Swap adjacent out-of-order pairs; after each full pass, a largest remaining value has moved to its final right position. With a flag, stop after a pass with no swaps. Worst Θ(n²); stable under swaps only for strictly greater keys. Useful for learning, not usually the best algorithm.")
],`void insertion_sort(int a[], int n) {
    for (int i = 1; i < n; ++i) {
        int x = a[i];
        int j = i;
        while (j > 0 && a[j-1] > x) {
            a[j] = a[j-1];
            --j;
        }
        a[j] = x;
    }
}`,["Start [5,2,4,1], sorted prefix [5].","Insert 2: shift 5 to index 1, write 2 at 0 → [2,5,4,1].","Insert 4: shift 5 to index 2; write 4 at 1 → [2,4,5,1].","Insert 1 by shifting the entire prefix → [1,2,4,5]."],"Save a[i] before shifting; otherwise its original value may be overwritten.","sort",[
Q("Insertion sort best-case runtime on sorted input?",["Θ(1)","Θ(n)","Θ(n²)"],1,"The outer loop still checks every element, but no shifts occur.","Every additional element is already in place."),
Q("What preserves insertion-sort stability?",["Shift while a[j-1]>=x","Shift only while a[j-1]>x","Always swap equal values"],1,"Leaving prior equal keys before the newly inserted key preserves their order.","Do equal keys need to move past each other?")
],C("Write one selection-sort pass: place the minimum element of a[start..n-1] at a[start]. Require 0<=start<n.",`void select_pass(int a[], int n, int start) {
    // your code
}`,["Track the index of the smallest seen element.","Avoid swapping while scanning; do the final swap once."],["[3,1,4], start=0 → [1,3,4]","[9,7,2,5], start=1 → [9,2,7,5]"],`void select_pass(int a[], int n, int start) {
    int k = start;
    for (int i = start+1; i < n; ++i)
        if (a[i] < a[k]) k = i;
    int t = a[start]; a[start] = a[k]; a[k] = t;
}`)),
L("sort-divide","03","Merge sort, quicksort & divide-and-conquer",60,"Reason about recursive sorting, partition correctness, recurrence trees and complexity trade-offs.",[
B("Divide then combine","Merge sort splits a range into two halves, recursively sorts each, then merges the sorted halves. Two pointers scan the input runs; copying the smaller head maintains sorted output. Copy the leftover run after the other is exhausted."),
B("Merge-sort complexity","For n elements, merging takes Θ(n) time; solving both halves yields T(n)=2T(n/2)+Θ(n)=Θ(n log n). A classic array implementation uses Θ(n) extra buffer space plus logarithmic stack depth. Choosing the left head on equality makes the merge stable."),
B("Quicksort partitions","Choose a pivot. Partition elements so one region is smaller than (or not greater than, depending on scheme) the pivot and the other region is not smaller. Put pivot at a final boundary or return partition boundaries, then recursively sort smaller ranges. The partition invariant must match its recursive contract."),
B("Balanced vs unbalanced splits","Quicksort averages Θ(n log n) under suitable random assumptions and has worst Θ(n²) for consistently extreme splits. A common in-place partition uses O(1) extra array storage, but recursion can use Θ(n) stack space in the worst case. Stable merge sort or randomized quicksort solve different practical constraints.")
],`// Merge two sorted input sequences into separate storage.
void merge(const int a[], int na, const int b[], int nb,
           int out[]) { // out can hold na+nb; nonoverlapping
    int i=0, j=0, k=0;
    while (i<na && j<nb) {
        if (a[i] <= b[j]) out[k++] = a[i++];
        else out[k++] = b[j++];
    }
    while (i<na) out[k++] = a[i++];
    while (j<nb) out[k++] = b[j++];
}`,["a=[1,6,9], b=[2,4,8]; compare heads 1 and 2: output 1.","Compare 6 and 2, then 6 and 4: output 2,4.","Compare 6 and 8, then 9 and 8: output 6,8.","b exhausted; copy 9. Output [1,2,4,6,8,9]."],"Both recursive branches must become strictly smaller. A faulty partition boundary may recurse on the same range forever.","merge",[
Q("Merge runs of lengths m and n in worst-case…",["Θ(m+n)","Θ(mn)","Θ(log(m+n))"],0,"At each step one input element moves to output; all elements are processed.","Count total pointer advances."),
Q("Quicksort consistently splits sizes 0 and n−1. Tight worst runtime?",["Θ(log n)","Θ(n log n)","Θ(n²)"],2,"Partitions cost n+(n−1)+...+1.","Expand the recurrence."),
Q("Which classic sorting algorithm is stable with left-on-tie merge?",["Merge sort","Ordinary selection sort","Arbitrary in-place quicksort"],0,"Choosing the earlier run for equal keys preserves ordering across the split.","Think about the order of keys split between halves.")
],C("Outline recursive merge sort on the half-open range [lo,hi). Assume merge_range(a,tmp,lo,mid,hi) merges already sorted halves and copies back.",`void msort(int a[], int tmp[], int lo, int hi) {
    // your code
}`,["Return immediately when range length is <=1.","Split at lo+(hi-lo)/2. Sort both halves then merge."],["[] stays []","[1] stays [1]","[3,1,2,1] → [1,1,2,3]"],`void msort(int a[], int tmp[], int lo, int hi) {
    if (hi-lo <= 1) return;
    int mid = lo + (hi-lo)/2;
    msort(a,tmp,lo,mid);
    msort(a,tmp,mid,hi);
    merge_range(a,tmp,lo,mid,hi);
}`)),
L("malloc","04","Dynamic allocation & free",60,"Allocate storage for runtime-sized data, track ownership and free exactly once.",[
B("When automatic arrays are not enough","An object that must outlive a function call or whose size needs to grow can use dynamically allocated storage. malloc from stdlib.h returns suitably aligned storage or a null pointer on failure; its bytes start indeterminate. calloc allocates an array with zeroed bytes."),
B("Compute bytes carefully","For n elements of type T, allocate n * sizeof(T). For a pointer p to T, sizeof *p makes the expression follow the type. Ensure multiplication cannot overflow size_t, and handle zero length according to your chosen contract. Check the returned pointer before dereference."),
B("Lifetime and ownership","free releases an allocation. free(NULL) is harmless; free on non-allocated objects, interior pointers or already freed allocations is invalid. All aliases to freed storage become unusable. Setting one pointer to NULL does not repair other aliases."),
B("Design an ownership policy","A creator may return ownership to a caller, and a destructor receives that ownership to release resources. Document which pointers are borrowed versus owned. Never leak an allocation when an error path occurs; clean up all allocations made so far. In an introductory exercise, if success is a stated precondition, document that instead of falsely claiming failure handling.")
],`#include <stdlib.h>
#include <stdint.h>
int *make_zeros(size_t n) {
    if (n == 0 || n > SIZE_MAX / sizeof(int)) return NULL;
    int *a = malloc(n * sizeof *a);
    if (a == NULL) return NULL;
    for (size_t i=0; i<n; ++i) a[i]=0;
    return a; // caller owns allocation
}
// Caller: int *a=make_zeros(5); ... free(a);`,["Check whether the multiplication fits size_t before allocating.","malloc reserves enough bytes for n ints; a initially holds an address or NULL.","The loop initializes every element to the integer value zero.","The returned pointer remains valid after make_zeros returns; the caller must free it."],"Using sizeof a allocates pointer-size bytes, not n times element-size bytes.","heap",[
Q("Which frees valid malloc storage exactly once?",["free(p+1)","free(p) with original allocated base pointer","free(&p)"],1,"free needs the original live allocated pointer or NULL.","Which address did malloc return?"),
Q("After free(p), q still aliases the old allocation. Can you read *q?",["Yes","No"],1,"The allocation's lifetime has ended regardless of pointer copies.","An address value is not ownership or lifetime."),
Q("malloc returns NULL. What's the next safe action?",["Dereference to check contents","Return/handle failure without dereference","Call free on a local stack field"],1,"Allocation failure must be handled before use.","NULL points to no object.")
],C("Write int *copy_array(const int a[], size_t n). Return newly allocated copy or NULL on n==0, size overflow, or allocation failure.",`int *copy_array(const int a[], size_t n) {
    // your code; assume <stdlib.h>, <stdint.h>
}`,["Check n > SIZE_MAX / sizeof(int).","Allocate n*sizeof *p; check p, then copy each element."],["[2,4,1] → distinct allocation [2,4,1]","n=0 → NULL","Forced allocation failure → NULL"],`int *copy_array(const int a[], size_t n) {
    if (n==0 || n > SIZE_MAX/sizeof(int)) return NULL;
    int *p = malloc(n * sizeof *p);
    if (!p) return NULL;
    for (size_t i=0;i<n;++i) p[i]=a[i];
    return p;
}`)),
L("realloc","04","Growing arrays & amortized analysis",50,"Resize an owned array safely and explain why geometric growth gives amortized constant append.",[
B("Length is not capacity","A growable array tracks used elements and allocated slots independently. Its invariant is 0≤length≤capacity; elements before length are initialized. An append may need to allocate a bigger block before writing the next element."),
B("realloc can move storage","For positive sizes, successful realloc returns the new allocation and invalidates the old pointer and aliases even if the address appears unchanged. On failure the original allocation stays live. Use a temporary pointer, then commit metadata only on success."),
B("Why doubling helps","If capacity doubles at each full append, copies occur at sizes 1,2,4,... . Their total over n successful appends is less than about 2n. Thus total work Θ(n), amortized Θ(1) per append. A single resizing append is still Θ(n). Adding exactly one slot each time leads to Θ(n²) total copies."),
B("Failure paths & overflow","Check capacity multiplication, byte multiplication and any length increments. Keep the old pointer and capacity unchanged if the request fails. A valid design can use allocate-copy-free instead of realloc when the exercise disallows it. Never assume old aliases survive capacity growth.")
],`#include <stdlib.h>
#include <stdbool.h>
#include <stdint.h>
struct vec { int *a; size_t len, cap; };
bool append(struct vec *v, int x) {
    if (v->len == v->cap) {
        if (v->cap > SIZE_MAX/2) return false;
        size_t nc = v->cap ? 2*v->cap : 1;
        if (nc > SIZE_MAX/sizeof *v->a) return false;
        int *p = realloc(v->a, nc * sizeof *p);
        if (!p) return false;
        v->a = p;
        v->cap = nc;
    }
    v->a[v->len++] = x;
    return true;
}`,["From an empty vector with NULL storage and cap=0, the first append grows capacity to 1.","Append again grows to 2, then to 4 when another full append arrives.","The fourth append fits without allocating.","Any failed positive-size realloc leaves the original vector fields unchanged."],"Never directly assign p=realloc(p,new_size) without preserving the old pointer if failure must be handled.","heap",[
Q("If realloc returns NULL for a positive byte request, what happened to the old allocation?",["It is always freed","It remains live","It becomes static"],1,"The original allocation is unchanged on failure.","Why keep a temporary pointer?"),
Q("Geometric capacity doubling: amortized append time?",["Θ(1)","Θ(log n)","Θ(n)"],0,"The total relocation cost is a geometric series O(n).","Amortized means aggregate cost divided across operations.")
],C("Compute the capacity sequence for 10 appends to an empty vector (capacity starts at 0, grows to 1, then doubles). Explain why append 9 is expensive.",`// capacity sequence and explanation`,["A resize happens only when length equals capacity.","List post-append capacity for each append, not requested capacity."],["Appends 1,2,3 grow to 1,2,4","Append 9 grows 8→16"],`// 1,2,4,4,8,8,8,8,16,16
// At append 9, eight existing items may need relocation;
 // the individual operation is O(n), amortized cost is Θ(1).`)),
L("lists","04","Linked lists, traversal & mutation",60,"Build and traverse singly linked nodes; splice and delete without losing ownership.",[
B("A sequence by links","A singly linked list is a chain of nodes, each storing data and a next pointer. The last link is NULL. An empty list is represented by NULL. Unlike an array, nodes need not occupy contiguous addresses; there is no constant-time indexing."),
B("Traversal","Start with head and advance cursor=cursor->next until NULL. Keep head unchanged if later operations need it; traversal uses a borrowed pointer. Visiting all n nodes is Θ(n). An invariant can state the prefix already examined."),
B("Insertion and deletion","Prepending creates a new node with next=old head, then updates head to the new node. Insertion after a known node is Θ(1). For removal, save the victim or its successor, redirect the predecessor (or head), then free the removed allocation if owned. Deleting by value first costs a search."),
B("Head updates and double pointers","A function can return the new head; alternatively struct node **head allows mutation of the caller's pointer itself. Check allocation failures and do not modify the chain until allocation succeeds. Free a whole list by saving next before freeing each current node.")
],`#include <stdlib.h>
struct node { int value; struct node *next; };
int length(const struct node *p) {
    int n=0;
    while (p) { ++n; p=p->next; }
    return n; // assume count fits int
}
void destroy(struct node *p) {
    while (p) {
        struct node *next=p->next;
        free(p);
        p=next;
    }
}`,["In 8→3→6→NULL, cursor initially references 8.","Three loop advances count all three nodes; the caller's head has not changed.","destroy stores 3's address before freeing 8, then advances to 3.","Every owned node is freed exactly once, provided the list is acyclic and unshared."],"Do not read p->next after free(p); the object's lifetime ended.","list",[
Q("What is the worst cost of reading the kth element in a singly linked list beginning at head?",["Θ(1)","Θ(k+1)","Θ(log k)"],1,"Follow one link per position until k.","Are node addresses contiguous?"),
Q("What must occur before freeing the current node during destroy?",["Save its next pointer","Set all aliases globally","Read freed memory"],0,"Save the successor while the object is still live.","Which field becomes invalid after free?"),
Q("Insertion at head with known head pointer costs…",["Θ(n)","Θ(log n)","Θ(1)"],2,"A fixed number of pointer changes plus allocation under the standard model.","No scan is needed.")
],C("Write int sum_list(const struct node *p), assuming every running prefix sum fits int and the list is acyclic.",`int sum_list(const struct node *p) {
    // your code
}`,["Maintain total=0 initially.","Visit a node, add its value, then advance to next."],["NULL → 0","2→4→-1 → 5","0 → 0"],`int sum_list(const struct node *p) {
    int total=0;
    while (p) { total += p->value; p=p->next; }
    return total;
}`)),
L("adt","05","Interfaces, modules & encapsulation",50,"Design an abstract data type from a contract and split implementation across files.",[
B("ADT describes behavior, not representation","A stack is specified by operations such as push, pop and peek and the ordering rule LIFO. It can be backed by an array or linked list. Clients rely on documented properties, preconditions, results, side effects and ownership, not hidden fields."),
B("Interface and implementation","A header declares types and function signatures for clients. A C file defines the data representation and operation bodies. A forward declaration struct stack; lets clients hold struct stack * but not inspect its fields, creating an opaque type. Include guards avoid repeated declarations."),
B("Separately compile and link","A typical workflow compiles each .c translation unit into an object file then links them. Example: cc -std=c11 -Wall -Wextra -Wpedantic -c stack.c; cc -c main.c; cc stack.o main.o -o app. The header is not a separate executable. A missing implementation commonly causes a linker error."),
B("Contract and representation invariant","Write which operations allocate, fail, mutate or transfer ownership. Establish the invariant in create, preserve it through all mutations, and release resources in destroy. Test behavior through the public API independently of internal representation. Internal helper functions can use static to avoid symbol collisions.")
],`/* bag.h */
#ifndef BAG_H
#define BAG_H
#include <stdbool.h>
struct bag;
struct bag *bag_create(void);
bool bag_add(struct bag *, int);
int bag_size(const struct bag *);
void bag_destroy(struct bag *);
#endif
/* bag.c defines struct bag and the bodies. */
/* client includes bag.h and calls documented operations. */`,["The client can declare a bag pointer but cannot allocate sizeof(struct bag).","bag_create creates the hidden representation and establishes its invariant.","bag_add may allocate but should return false without corrupting the representation on failure.","bag_size is read-only through its pointer parameter; bag_destroy releases ownership."],"Do not expose hidden fields just to make tests easier; use interface-level tests for client contracts.","adt",[
Q("Why use an incomplete struct declaration in a public header?",["To force clients to know every field","To hide representation while allowing pointers","To make memory management automatic"],1,"Clients can hold opaque pointers without depending on fields.","Can sizeof an incomplete struct type be computed?"),
Q("A function declared in header has no definition linked into app. Likely error stage?",["Linking","Runtime only","Preprocessing comments"],0,"The compiler can type-check the declared call; the linker must find its definition.","Declarations are not bodies.")
],C("Specify an opaque integer queue header: create, enqueue returning bool, dequeue into out parameter returning bool, destroy. Include sensible guards.",`// queue.h
`,["Expose struct queue; not its fields.","A bool result reports empty/failure; an int *out can receive a successfully removed value."],["Header supports client calls without exposing struct layout","Create/destroy ownership documented by your contracts","Dequeue of empty queue reports false"],`#ifndef QUEUE_H
#define QUEUE_H
#include <stdbool.h>
struct queue;
struct queue *queue_create(void);
bool queue_enqueue(struct queue *, int);
bool queue_dequeue(struct queue *, int *);
void queue_destroy(struct queue *);
#endif`)),
L("stack-queue","05","Stacks, queues & deques",55,"Implement FIFO/LIFO operations and choose representations suited to the workload.",[
B("Stack behavior","A stack removes the most recently inserted item (last in, first out). Applications include matched brackets, undo operations and depth-first traversal. An array-backed stack with dynamic doubling gives amortized Θ(1) push and Θ(1) pop; a linked stack uses insertion/removal at head."),
B("Queue behavior","A queue removes the earliest inserted item (first in, first out). Applications include breadth-first traversal and task scheduling. A linked queue with both front and rear pointers supports enqueue at rear and dequeue at front in Θ(1), preserving both null on empty."),
B("Circular arrays","An array queue need not shift elements after dequeue. Track head position and used length. For capacity c>0, inserting at index (head+length)%c wraps the rear around the array (assuming no intermediate overflow). Dequeue increments head modulo capacity. Resize by copying logical order, not raw physical order."),
B("Empty-state contracts","An integer-returning pop cannot reserve an arbitrary sentinel without excluding that integer from the domain. Instead return bool and store the value via out parameter on success. On failure leave the output unchanged. A deque supports both-end insertion and removal.")
],`#include <stdbool.h>
struct small_queue {
    int a[8];
    unsigned head, len;
};
bool enqueue(struct small_queue *q,int x) {
    if (q->len==8) return false;
    q->a[(q->head+q->len)%8]=x;
    ++q->len; return true;
}
// out must designate writable int storage outside q.
bool dequeue(struct small_queue *q,int *out) {
    if (q->len==0) return false;
    *out=q->a[q->head];
    q->head=(q->head+1)%8;
    --q->len; return true;
}`,["With head=6,len=2, elements occupy indices 6 and 7.","enqueue writes at (6+2)%8=0 and increments length.","dequeue returns a[6], then head=7.","The logical sequence occupies indices 7 then 0 after removal."],"If a linked queue removes its final node, both front and rear must become NULL.","queue",[
Q("Push 4, then 8, then pop a stack. Removed value?",["4","8","Both"],1,"LIFO removes the most recent insertion.","Imagine stacking books."),
Q("Enqueue 4, then 8, then dequeue. Removed value?",["4","8","Both"],0,"FIFO removes the earliest insertion.","Imagine waiting in line."),
Q("Circular queue cap=8, head=7, len=2. Next insertion index?",["9","1","0"],1,"(7+2)%8=1.","Reduce modulo capacity.")
],C("Write a safe pop for struct stack { int a[10]; int len; }; return bool and set *out only on success. Require live initialized s with 0 <= len <= 10 and a writable out that does not alias the representation.",`bool pop(struct stack *s, int *out) {
    // your code
}`,["Check len==0 and return false.","The final valid index is len−1; decrement before reading that index."],["[4,9], len=2 → true, out=9, len=1","Empty → false, out unchanged"],`bool pop(struct stack *s, int *out) {
    if (s->len==0) return false;
    *out=s->a[--s->len];
    return true;
}`)),
L("trees","05","Trees, recursive traversals & BSTs",60,"Model hierarchical data, trace tree recursion and analyze search by height.",[
B("Tree vocabulary","A rooted binary tree has nodes with up to two children; an empty subtree is NULL. A leaf has no children. The depth of a node counts edges from root; height counts edges on the longest downward path, with an empty tree height of −1 under this convention."),
B("Three depth-first traversals","Preorder visits root before left and right; inorder visits left, root, right; postorder visits left and right before root. A breadth-first traversal uses a FIFO queue to visit one depth at a time. Traversal of n nodes is Θ(n)."),
B("Binary search tree invariant","For a set with unique keys, every key in a node's left subtree is smaller, and every key in its right subtree is larger. This is a global subtree property, not merely a check against the immediate children. Search follows one branch per comparison."),
B("Insert, delete and complexity","Insert a missing key at an empty link found by searching; maintain uniqueness. Delete a leaf by unlinking; a one-child node can be replaced by its child; a two-child node can copy the successor key (minimum of right subtree), then remove that successor. Search/insert/delete cost O(h+1), logarithmic for a balanced shape and linear for a chain. Free owned trees in postorder.")
],`#include <stdbool.h>
struct tree { int key; struct tree *left,*right; };
bool contains(const struct tree *t,int key) {
    while (t) {
        if (key==t->key) return true;
        t=key<t->key ? t->left : t->right;
    }
    return false;
}
int height(const struct tree *t) {
    if (!t) return -1;
    int l=height(t->left), r=height(t->right);
    return 1+(l>r?l:r);
}`,["Insert order 7,3,11,9,15 gives root 7, left 3, right 11 with children 9 & 15.","contains(...,9) compares 9 with 7, then 11, then 9.","Inorder visits 3,7,9,11,15 (sorted order).","Height is 2 edges; a sorted insertion order without balancing can form a chain."],"A BST's children may look correctly ordered while a deeper descendant breaks the root's constraint.","tree",[
Q("Inorder traversal of a BST with distinct keys produces…",["Insertion order","Ascending sorted order","Level order"],1,"Left subtree keys are smaller; then root; then right subtree.","Use the BST invariant recursively."),
Q("Height (edges) of a single-node tree?",["-1","0","1"],1,"A longest path from the root to itself has zero edges.","The empty tree is height -1 in this lesson."),
Q("Worst search in an unbalanced BST with n keys?",["Θ(n)","Θ(log n) guaranteed","Θ(1)"],0,"The tree may degenerate into a chain.","Balance is not automatic.")
],C("Write int count_leaves(const struct tree *t). Empty tree has zero leaves; a node with two NULL children is a leaf.",`int count_leaves(const struct tree *t) {
    // your code
}`,["Check !t first.","If both children are NULL, return 1; otherwise sum leaf counts in both subtrees."],["NULL → 0","Single node → 1","Root with two leaf children → 2"],`int count_leaves(const struct tree *t) {
    if (!t) return 0;
    if (!t->left && !t->right) return 1;
    return count_leaves(t->left)+count_leaves(t->right);
}`)),
L("hash","05","Dictionaries & hash tables",50,"Map keys to values, manage collisions, and reason about expected and worst-case lookup.",[
B("Dictionary versus sequence","A dictionary maps distinct keys to associated values; operations include find, insert/update and remove. The ADT does not prescribe a hash table: an unsorted list, sorted array or balanced search tree are also possible representations."),
B("Hash function and buckets","A hash function maps a key to an integer; use a nonnegative bucket index in [0,m). Different keys can collide. Equal keys must hash consistently, and the representation must resolve collisions rather than overwrite a distinct key."),
B("Separate chaining and open addressing","With separate chaining, each bucket holds a collection of entries; search compares keys in the selected bucket. Open addressing instead probes candidate slots until a key or permissible empty slot is found. Deletion requires keeping probe sequences valid, e.g. with tombstones or reinsertion."),
B("Load factor and guarantees","Load factor α=n/m measures occupancy (entries/buckets). Under suitable hash distribution and bounded α, chained table lookup is expected O(1+α), usually O(1) with growth. Worst-case costs Θ(n) if keys collide into one chain. Resizing requires rehashing since bucket indices depend on m.")
],`// For unsigned integer keys in a positive-size table:
unsigned bucket(unsigned key,unsigned m) {
    return key % m;
}
// With m=5, keys 12, 7, 4 go to buckets 2, 2, 4.
`,["12%5=2; put the first entry into bucket 2.","7%5=2 also; compare keys when storing, do not overwrite 12.","4%5=4; it occupies a different bucket.","Find 7 by computing bucket 2 and walking its chain until matching key."],"Hash function equality is not key equality. Treat collisions explicitly.","hash",[
Q("Keys 7 and 15 with hash k%8 go to…",["Different buckets","Same bucket 7","Bucket 0"],1,"Both remainders are seven.","Compute each key modulo eight."),
Q("Why can a hash table lookup be Θ(n)?",["Every key could collide in one bucket","Modulo takes n steps","All lookup algorithms are linear"],0,"A chain of n entries requires scanning them.","Expected and worst-case guarantees differ."),
Q("After changing bucket count, why rehash entries?",["We need new keys","Bucket indices depend on m","Keys disappear otherwise from memory"],1,"The same key may map to another index after m changes.","Compare k%5 and k%10.")
],C("Given a chained bucket struct entry { unsigned key; int value; struct entry *next; }; implement find in a chosen bucket, returning bool and setting *out on success. Require out to designate a writable int outside the chain.",`bool find_in_bucket(const struct entry *p, unsigned key, int *out) {
    // your code
}`,["Iterate over the chain like a linked list.","Compare keys, not their hash; return false at NULL."],["Chain keys 7,12; search 12 → true, associated value","Missing key → false, out unchanged"],`bool find_in_bucket(const struct entry *p,unsigned key,int *out) {
    while (p) {
        if (p->key==key) { *out=p->value; return true; }
        p=p->next;
    }
    return false;
}`)),
L("debug","06","Testing, debugging & C workflow",45,"Develop a repeatable workflow for faults, warnings, input edge cases and memory ownership.",[
B("Separate failures by stage","Syntax/type errors are commonly compile-time diagnostics; unresolved functions are often linkage failures; assertions, invalid memory access and incorrect results happen during execution. A successful compile does not prove correctness, and a test suite passing cannot prove all inputs correct."),
B("Local tooling","Use cc -std=c11 -Wall -Wextra -Wpedantic -g program.c -o program. Compiler warnings are signals to inspect, not obstacles to hide. With Clang or GCC on a supported platform, -fsanitize=address,undefined helps detect some memory and undefined-behavior bugs. Exact CS136L tooling and submission conventions must come from the term instructions."),
B("Design a partition of tests","Include representative normal cases, empty/singleton, first/last positions, duplicates, already sorted and reverse sorted inputs, growth boundaries, and ownership error paths where applicable. Assertions verify contracts in debug builds; program logic should handle recoverable invalid external inputs."),
B("Reproduce before repair","Write or isolate a smallest failing test. Trace state and identify the first deviation between expected and actual behavior. Fix the cause, keep the test, rerun existing coverage, and reason about affected invariants. In Git, small readable commits and tests make regressions easier to isolate.")
],`// Defect: last valid index is n-1, not n.
int broken_sum(const int a[],int n) {
    int total=0;
    for (int i=0;i<=n;++i)
        total+=a[i];
    return total;
}
// Compile with warnings and, where supported, sanitizers.
`,["For n=1 and a[0]=9, first iteration accesses index 0.","Second iteration uses index 1, outside the single element.","A sanitizer may reveal the out-of-bounds read, but do not depend on a crash.","Change <= n to < n and add n=0, n=1, many-element tests."],"A program that happens to print the expected result after undefined behavior is still incorrect.","arrays",[
Q("A compiled program reads a[n] for n-element a and prints a plausible value. Correct?",["Yes, if no crash","No; out-of-bounds read is undefined behavior"],1,"Undefined behavior is not legitimized by one observed result.","Did the program only access valid objects?"),
Q("What is a useful test for a queue implementation?",["Only enqueue 3 once","Create, fill, drain, wrap, empty, reuse and failure paths","Skip empty states"],1,"Transitions expose boundary and representation invariant faults.","Think beyond the successful operation itself.")
],C("Find and fix the bug in broken_sum; include a one-element and zero-element test. Assume every prefix sum fits int.",`// fix broken_sum and propose assertions`,["The loop condition visits n as an index.","For n==0, the loop should not access any element."],["n=0 → 0","[8] → 8","[2,-1,4] → 5"],`int sum(const int a[],int n) {
    int total=0;
    for (int i=0;i<n;++i) total+=a[i];
    return total;
}
 // assert(sum(NULL,0)==0);
 // int a[]={8}; assert(sum(a,1)==8);`)),
L("capstone","06","Capstone: design a task manager",70,"Combine an opaque ADT, linked or growable storage, memory ownership, invariants and complexity analysis.",[
B("Write the client-facing specification first","Imagine a task manager with integer IDs and priorities. It supports insert unique ID, remove ID, query priority, report count, and destroy. Require create to return a valid empty manager or NULL; insert must not mutate on failure or duplicate ID. Distinguish key uniqueness from priority ties."),
B("Representation alternatives","An unsorted dynamic array gives amortized fast append only after uniqueness is checked (linear search), and may use O(n) shifting on removal. A linked list allows direct unlink after predecessor search but worst-case search is linear. A balanced tree or well-sized hash table can improve key lookup, at implementation and maintenance cost."),
B("Choose one, prove it, test it","A linked-list design maintains acyclic unique-key nodes, each owned by the manager, and normalized count equal to node count. create establishes head=NULL/count=0; successful insert allocates and prepends after duplicate search; remove relinks and frees; destroy traverses saving next before free."),
B("Complexity and failure reporting","For the basic linked implementation, insert/query/remove Θ(n) worst-case, count Θ(1), destroy Θ(n). Document ownership and failure behavior. Build a test matrix: empty query, duplicate insert, removing head/middle/tail, absent ID, growth/failure, destroy all; use no actual user data in simulated tests."),
B("Exam technique","When asked for code, write the contract, explicitly handle empty/size-one cases, state loop or recursion invariant, then trace a small counterexample. When asked for complexity, define n and describe the dominant work. Distinguish asymptotic guarantee from one test's outcome.")
],`// task_manager.h (interface only)
#ifndef TASK_MANAGER_H
#define TASK_MANAGER_H
#include <stdbool.h>
struct task_manager;
struct task_manager *tm_create(void);
bool tm_insert(struct task_manager *, int id, int priority);
bool tm_remove(struct task_manager *, int id);
bool tm_query(const struct task_manager *, int id, int *out);
int tm_count(const struct task_manager *);
void tm_destroy(struct task_manager *);
#endif`,["Choose the representation only after reading the contract.","Build create and destroy together to establish consistent allocation ownership.","Implement query first and use it to test unique IDs before insertion.","Verify remove handles head changes and decrements count exactly once."],"Do not confuse an interface declaration with a finished implementation or claim a successful browser simulation proves your C submission correct.","list",[
Q("Which invariant belongs to the linked task manager?",["Every task must have the same priority","count equals the number of owned nodes, with unique IDs","Client can edit hidden fields directly"],1,"The representation must preserve uniqueness and count consistency.","What is promised by the API?"),
Q("Why can't uniqueness-checked linked-list insertion be called Θ(1) worst-case?",["malloc can't allocate","Duplicate search may traverse n nodes","head is always NULL"],1,"The pointer splice is constant time; finding whether a duplicate exists is not.","Include all work in the operation."),
Q("What must a remove function do on a missing ID?",["Free the head anyway","Leave manager unchanged and report false","Decrement count"],1,"A failed operation must obey its non-mutation contract.","Check the result against the ADT specification.")
],C("Implement tm_query for a manager with head pointing to nodes {id,priority,next}. Return false without writing out when not found. Require out to designate valid writable int storage outside the manager representation.",`bool tm_query(const struct task_manager *m, int id, int *out) {
    // your code
}`,["Use a read-only cursor beginning at m->head.","Only write *out when p->id equals the key; do not mutate list."],["Empty manager → false, out unchanged","Existing ID 7 priority 20 → true, out=20","Missing ID → false"],`bool tm_query(const struct task_manager *m,int id,int *out) {
    const struct task *p=m->head;
    while (p) {
        if (p->id==id) { *out=p->priority; return true; }
        p=p->next;
    }
    return false;
}`))
];
