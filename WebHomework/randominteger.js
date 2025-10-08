function randomInt(){
    let min=1,max=100;
    min = Math.ceil(min);//Assign a value that is greater than or equal to min
    max = Math.floor(max);//Assign a value that is less than or equal to max
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
