### Q1
```javascript
function priorityTag(n) {
    if (n === 0) {
        return "zero";
    } else if (n < 0) {
        return "negative";
    } else if (n % 2 === 0 && n % 6 === 0) {
        return "even-multiple";
    } else if (n % 2 === 0) {
        return "even";
    } else {
        return "odd";
    }
}
```

### Q2
```javascript
function countDigits(n) {
    if (n === 0) {
        return 1;
    }

    if (n < 0) {
        n = Math.abs(n);
    }

    let count = 0;

    while (n > 0) {
        count++;
        n = Math.floor(n / 10);
    }

    return count;
}
```

### Q3
```javascript
function firstRepeating(arr) {
    let seen = {};

    for (let i = 0; i < arr.length; i++) {
        let value = arr[i];

        if (seen[value] === true) {
            return value;
        }

        seen[value] = true;
    }

    return -1;
}
```

### Q4
```javascript
function removeDuplicates(arr) {
    let seen = {};
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        let value = arr[i];

        if (seen[value] !== true) {
            result.push(value);
            seen[value] = true;
        }
    }

    return result;
}
```

### Q5

**Snippet A**
```text
5
Error
```

**Snippet B**
```text
undefined
```

**Snippet C**
```text
20
10
```

**Snippet D**
```text
60
100
```

### Q6
```javascript
function multiplyValues(obj, n) {
    let result = {};

    for (let key in obj) {
        result[key] = obj[key] * n;
    }

    return result;
}
```