var longestCommonPrefix = function(strs) {
    let body = strs[0];  

    for (let i = 0; i < strs.length; i++) {

        for (let j = i + 1; j < strs.length; j++) {

            let temp = ""; 

            for (let h = 0; h < strs[i].length && h < strs[j].length; h++) {

                if (strs[i][h] === strs[j][h]) {
                    temp += strs[i][h]; 
                } else {
                    break; د
                }
            }

            
            if (temp.length < body.length) {
                body = temp;
            }
        }
    }

    return body;
};


