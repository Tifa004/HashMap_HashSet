// const { linkedlist, HashMap } = require('./script');



// // // ======== HASHMAP TESTS ========

// // console.log("\n--- HashMap Tests ---");
// // let hm = new HashMap();

// // // 1. Initially empty
// // console.log("Initial length:", hm.getLength()); // expect 0
// // console.log("Get from empty map:", hm.get("anything")); // expect null
// // console.log("Has on empty map:", hm.has("anything")); // expect false
// // console.log("Remove from empty map:", hm.remove("anything")); // expect false

// // // 2. set() and get()
// // hm.set("apple", 10);
// // hm.set("banana", 20);
// // hm.set("cherry", 30);
// // console.log("Get apple:", hm.get("apple"));   // expect 10
// // console.log("Get missing key:", hm.get("mango")); // expect null

// // // 3. has()
// // console.log("Has apple?", hm.has("apple")); // true
// // console.log("Has mango?", hm.has("mango")); // false

// // // 4. Updating existing key
// // hm.set("banana", 200);
// // console.log("Updated banana:", hm.get("banana")); // expect 200

// // // 5. Collision test
// // let key1 = "a"; // choose keys you know will collide for your hash
// // let key2 = "b";
// // hm.set(key1, 111);
// // hm.set(key2, 222);
// // console.log(`Collision test: ${key1} ->`, hm.get(key1));
// // console.log(`Collision test: ${key2} ->`, hm.get(key2));

// // // 6. Special key edge cases
// // hm.set("", "empty string key");
// // hm.set("a".repeat(1000), "long key");
// // hm.set(123, "number key");
// // console.log("Empty string key:", hm.get(""));
// // console.log("Long key length stored:", hm.get("a".repeat(1000)).length === "long key".length);
// // console.log("Number key:", hm.get(123));

// // // 7. keys(), values(), entries()
// // console.log("All keys:", hm.keys());
// // console.log("All values:", hm.values());
// // console.log("All entries:", hm.entries());


// // // 8. Remove specific keys
// // console.log("Remove apple:", hm.remove("apple")); // true
// // console.log("Remove missing key:", hm.remove("mango")); // false
// // console.log("Has apple after remove?", hm.has("apple")); // false

// // // 9. Length tracking
// // console.log("Length after removals:", hm.getLength());
// // // 10. Clear
// // hm.clear();
// // console.log("Length after clear:", hm.getLength()); // 0
// // console.log("Keys after clear:", hm.keys());        // []

// // // ======== LINKED LIST TESTS ========

// // console.log("\n--- LinkedList Tests ---");
// // let ll = new linkedlist();

// // // 1. Empty list behavior
// // console.log("Empty head:", ll.head); // null
// // console.log("Find on empty list:", ll.find("x")); // null
// // console.log("Remove on empty list:", ll.remove("x")); // false
// // console.log("RemoveAll empty:", ll.removeAll()); // 0

// // // 2. Append nodes
// // ll.append("x", 1);
// // ll.append("y", 2);
// // ll.append("z", 3);
// // console.log("Keys:", ll.getKeys()); // ["x","y","z"]
// // console.log("Values:", ll.getValues()); // [1,2,3]
// // console.log("Find y:", ll.find("y")); // 2
// // console.log("Find missing key:", ll.find("m")); // null
// // console.log("KeyVal pairs:", ll.keyVal());

// // // 3. Update existing
// // ll.update("y", 200);
// // console.log("Updated y:", ll.find("y")); // 200
// // console.log("Update missing key:", ll.update("missing", 999)); // expect false

// // // 4. Remove middle, head, tail, only node
// // ll.remove("y");
// // console.log("After remove middle:", ll.getKeys()); // ["x","z"]

// // ll.remove("x");
// // console.log("After remove head:", ll.getKeys()); // ["z"]

// // ll.remove("z");
// // console.log("After remove tail:", ll.getKeys()); // []

// // // Remove only node case
// // ll.append("solo", 999);
// // ll.remove("solo");
// // console.log("After removing only node:", ll.getKeys()); // []

// // // 5. RemoveAll
// // ll.append("a", 1);
// // ll.append("b", 2);
// // console.log("RemoveAll count:", ll.removeAll()); // 2
// // console.log("Keys after removeAll:", ll.getKeys()); // []

// // // 6. toString
// // ll.append("foo", 123);
// // ll.append("bar", 456);
// // console.log("toString output:", ll.toString());

// // // 7. Special key tests
// // ll.append("", "empty key");
// // console.log("Empty key find:", ll.find("")); // "empty key"
// // ll.append(0, "zero key");
// // console.log("Zero key find:", ll.find(0)); // "zero key"

// const map = new HashMap(2, 0.5); 
// // capacity = 2, loadFactor = 0.5 → regrow after 1 insert

// console.log('--- Initial capacity:', map.arr.length);

// // Insert enough keys to trigger regrow
// map.set('a', 1); // length = 1 (no regrow yet)
// map.set('b', 2); // length = 2 → regrow should happen here
// map.set('c', 3); // length = 3 → maybe another regrow depending on loadFactor
// map.set('d', 4);

// // Check capacity after regrow
// console.log('--- Capacity after regrow:', map.arr.length);
// console.log(map.entries())
// // Verify all keys still exist after regrow
// console.assert(map.get('a') === 1, 'Value for a should be 1');
// console.assert(map.get('b') === 2, 'Value for b should be 2');
// console.assert(map.get('c') === 3, 'Value for c should be 3');
// console.assert(map.get('d') === 4, 'Value for d should be 4');

// // Overwrite a value after regrow
// map.set('a', 100);
// console.assert(map.get('a') === 100, 'Value for a should now be 100');

// // Insert colliding keys (if your hash function causes them)
// map.set('Aa', 'collision1');
// map.set('BB', 'collision2');

// // Verify collision handling still works
// console.assert(map.get('Aa') === 'collision1', 'Collision key Aa failed');
// console.assert(map.get('BB') === 'collision2', 'Collision key BB failed');

// console.log('✅ All regrow tests passed!');

const { HashSet } = require('./script');

const set = new HashSet();
set.add('apple');
set.add('banana');
set.add('apple'); // duplicate ignored

console.log(set.keys());   // [ 'apple', 'banana' ]
console.log(set.has('banana')); // true
console.log(set.size);     // 2

set.delete('apple');
console.log(set.keys());   // [ 'banana' ]
