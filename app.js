var humans=[
    {
        fullname:'ali shams',
        age:21,
        jobs:'gamer,salesma',
        gender:'male',
        hascar:true
    },
    {
       fullname:'sara amiri',
        age:19,
        jobs:'',
        gender:'female',
        hascar:false 
    }
];
var agecondition =humans[0].age>18&&humans[1].age>18;
var carcondition =humans[0].hascar||humans[1].hascar;
var jobcondition =humans[0].jobs.lengt>0||humans[1].jobs.lengt>0
if (agecondition&& carcondition&&jobcondition) {
    console.log('they can married');
    
} else {
    console.log('they cant married');
    
}



