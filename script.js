class node{
    constructor(key,value){
        this.key=key;
        this.val=value;
        this.next=null
    }
    
}

class linkedlist{
    constructor(){
        this.head=null;
        this.tail=null;
    }

    append(key,val){
        const newNode = new node(key,val);
        if(!this.head){
            this.head=newNode;
            this.tail=newNode;
        } else {
            this.tail.next=newNode;
            this.tail=newNode;
        }
    }

    find(key) {
        let current = this.head;
        while (current) {
            if (current.key === key) {
                return current.val;
            }
            current = current.next;
        }
        return null;
    }

    getKeys(){
        let current = this.head;
        let keyArr=[]
        while (current) {
            keyArr.push(current.key)
            current = current.next;
        }
        return keyArr;
    }

    getValues(){
        let current = this.head;
        let valArr=[]
        while (current) {
            valArr.push(current.val)
            current = current.next;
        }
        return valArr;
    }
    keyVal(){
        let current = this.head;
        let Arr=[]
        while (current) {
            Arr.push([current.key,current.val])
            current = current.next;
        }
        return Arr;
    }

    update(key,val){
        let current=this.head;
        while(current){
            if(current.key===key){
                current.val=val;
                return true;
            }
            current=current.next;
        }
        return false;
    }

    toString(){
        let current=this.head
        let string='';
        while (current) {
            string += `( ${current.val} ) -> `;
            current = current.next;
        }

        string += 'null';
        return string;
    }

    remove(key) {
        if (!this.head) return false;

        if (this.head.key === key) {
            this.head = this.head.next;
            return true;
        }

        let current = this.head;
        while (current.next && current.next.key !== key) {
            current = current.next;
        }

        if (current.next && current.next.key === key) {
            current.next = current.next.next;
            return true;
        }
        return false;
    }

    removeAll(){
        let current=this.head;
        let count=0
        while(current){
            current=current.next;
            count++
        }
        this.head = null;
        this.tail = null;
        return count;
       
    }

}

class HashMap{
    

    constructor(size=16,load_factor=0.75){
        this.init(size);
        this.length=0
        this.load_factor=load_factor;
    }
    murmurhash3_32_gc(key, seed = 0) {
        let remainder = key.length % 4;
        let bytes = key.length - remainder;
        let h1 = seed;
        let c1 = 0xcc9e2d51;
        let c2 = 0x1b873593;
        let i = 0;

        while (i < bytes) {
            let k1 = (key.charCodeAt(i) & 0xff) |
                    ((key.charCodeAt(i + 1) & 0xff) << 8) |
                    ((key.charCodeAt(i + 2) & 0xff) << 16) |
                    ((key.charCodeAt(i + 3) & 0xff) << 24);
            i += 4;

            k1 = Math.imul(k1, c1);
            k1 = (k1 << 15) | (k1 >>> 17);
            k1 = Math.imul(k1, c2);

            h1 ^= k1;
            h1 = (h1 << 13) | (h1 >>> 19);
            h1 = Math.imul(h1, 5) + 0xe6546b64;
        }

        let k1 = 0;
        switch (remainder) {
            case 3: k1 ^= key.charCodeAt(i + 2) << 16;
            case 2: k1 ^= key.charCodeAt(i + 1) << 8;
            case 1:
            k1 ^= key.charCodeAt(i);
            k1 = Math.imul(k1, c1);
            k1 = (k1 << 15) | (k1 >>> 17);
            k1 = Math.imul(k1, c2);
            h1 ^= k1;
        }

        h1 ^= key.length;
        h1 ^= h1 >>> 16;
        h1 = Math.imul(h1, 0x85ebca6b);
        h1 ^= h1 >>> 13;
        h1 = Math.imul(h1, 0xc2b2ae35);
        h1 ^= h1 >>> 16;

        let index= Math.abs(h1 >>> 0) % this.arr.length;
        return index;
    }

    init(size){
        this.arr=Array.from({ length: size }, () => new linkedlist());
    }

    regrow(){
        const regrowArr=this.entries();
        this.init(this.arr.length*2)
        for( const i of regrowArr){
            this.set(i[0],i[1]);
        }
    }
    set(key,value){
        if(this.length>this.load_factor*this.arr.length) this.regrow();
        let index=this.murmurhash3_32_gc(key);
        if(this.arr[index].find(key)!==null){
            this.arr[index].update(key,value);
        } else{
            this.arr[index].append(key,value);
            this.length++;
        }
    }

    get(key){
        let index=this.murmurhash3_32_gc(key);
        return this.arr[index].find(key)
    }

    has(key){
        let index=this.murmurhash3_32_gc(key);
        if(this.arr[index].find(key)){
            return true;
        } else{
            return false;
        }
    }

    remove(key){
        let index=this.murmurhash3_32_gc(key);
        if(this.arr[index].remove(key)){
            this.length--;
            return true;
        }
        return false;
    }

    getLength(){
        return this.length;
    }

    clear(){
        this.init(this.arr.length);
        this.length = 0;
    }


    keys(){
        let keyArr=[];
        for(let i=0;i<this.arr.length;i++){
            
            keyArr=keyArr.concat(this.arr[i].getKeys())
        }
        return keyArr;
    }

    values(){
        let valArr=[];
        for(let i=0;i<this.arr.length;i++){
            valArr=valArr.concat(this.arr[i].getValues())
        }
        return valArr;
    }

    entries(){
        let Arr=[];
        for(let i=0;i<this.arr.length;i++){
            Arr=Arr.concat(this.arr[i].keyVal())
        }
        return Arr;
    }

}

class HashSet {
    constructor(size = 16, load_factor = 0.75) {
        this.load_factor = load_factor;
        this.length = 0;
        this.init(size);
    }

    init(size) {
        this.arr = Array.from({ length: size }, () => []); // each bucket is an array
    }

    murmurhash3_32_gc(key, seed = 0) {
        let remainder = key.length % 4;
        let bytes = key.length - remainder;
        let h1 = seed;
        let c1 = 0xcc9e2d51;
        let c2 = 0x1b873593;
        let i = 0;

        while (i < bytes) {
            let k1 =
                (key.charCodeAt(i) & 0xff) |
                ((key.charCodeAt(i + 1) & 0xff) << 8) |
                ((key.charCodeAt(i + 2) & 0xff) << 16) |
                ((key.charCodeAt(i + 3) & 0xff) << 24);
            i += 4;

            k1 = Math.imul(k1, c1);
            k1 = (k1 << 15) | (k1 >>> 17);
            k1 = Math.imul(k1, c2);

            h1 ^= k1;
            h1 = (h1 << 13) | (h1 >>> 19);
            h1 = Math.imul(h1, 5) + 0xe6546b64;
        }

        let k1 = 0;
        switch (remainder) {
            case 3:
                k1 ^= key.charCodeAt(i + 2) << 16;
            case 2:
                k1 ^= key.charCodeAt(i + 1) << 8;
            case 1:
                k1 ^= key.charCodeAt(i);
                k1 = Math.imul(k1, c1);
                k1 = (k1 << 15) | (k1 >>> 17);
                k1 = Math.imul(k1, c2);
                h1 ^= k1;
        }

        h1 ^= key.length;
        h1 ^= h1 >>> 16;
        h1 = Math.imul(h1, 0x85ebca6b);
        h1 ^= h1 >>> 13;
        h1 = Math.imul(h1, 0xc2b2ae35);
        h1 ^= h1 >>> 16;

        return Math.abs(h1 >>> 0) % this.arr.length;
    }

    regrow() {
        const allKeys = this.keys();
        this.init(this.arr.length * 2);
        this.length = 0;
        for (const key of allKeys) {
            this.add(key);
        }
    }

    add(key) {
        if (this.has(key)) return; // avoid duplicates
        if (this.length > this.load_factor * this.arr.length) {
            this.regrow();
        }
        let index = this.murmurhash3_32_gc(key);
        this.arr[index].push(key);
        this.length++;
    }

    has(key) {
        let index = this.murmurhash3_32_gc(key);
        return this.arr[index].includes(key);
    }

    delete(key) {
        let index = this.murmurhash3_32_gc(key);
        let bucket = this.arr[index];
        let pos = bucket.indexOf(key);
        if (pos !== -1) {
            bucket.splice(pos, 1);
            this.length--;
            return true;
        }
        return false;
    }

    clear() {
        this.init(this.arr.length);
        this.length = 0;
    }

    keys() {
        return this.arr.flat();
    }

    get size() {
        return this.length;
    }
}

