grammar UniversityStudents

entry Model:
    (students += Student
    | disciplines += Discipline
    | universities += University
    | studyStatements += StudyStatement)*;

Student:
    'student' name=ID 'age' age=INT;

Discipline:
    'discipline' name=ID;

University:
    'university' name=ID '{'
        'disciplines' disciplines+=[Discipline] (',' disciplines+=[Discipline])*
    '}';

StudyStatement:
    student=[Student] 'studies' discipline=[Discipline] 'at' university=[University];

terminal ID: /[_a-zA-Z][\w_]*/;
terminal INT returns number: /[0-9]+/;

hidden terminal WS: /\s+/;
hidden terminal SL_COMMENT: /\/\/[^\n\r]*/;
hidden terminal ML_COMMENT: /\/\*[\s\S]*?\*\//;