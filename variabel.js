// variabel : untuk menyimpan data 
// syantax ; var NAMAVARIABEL
var programName = 'JCWD';
console.log (programName);

// hasil yang keluar bakal = 'JCWD'

                // rules pembuatan variabel 
                // 1. Nama variabel tidak boleh ambigu(harus jelas se jelas sejelas nya)
var streetName = 'Bung karno';
// yang di atas, karena bisa saja mengarah ke stadion, nama jalan, presiden dll \

                // 2. nama variabel bisa di tulis dengan format camelCase, PascalCase, snake_case
var stundentName;   // caps nya untuk huruf depan selanjut nya
var StudentName;    // sertiap kata dan huruf deapn nya caps  
var student_name;   // mo caps tapi spasi di ganti menjadi _ (underscore)
 
// student score module01
var StudentScoreModule01 = 100;
var studentScoreModule01 = 90;
var student_score_module01 = 70;
console.log(student_score_module01); // 70 hasil yang keluar nanti nya bakal sesuai yang tertulis (Harus teliti)
console.log(StudentScoreModule01); //  90

                //3. Nama variabel tidak boleh di awali dengan angka atau special carakter (keculali _ dan $
//var 5studentScoreModule01
//var @studentScoreModule01  //dua ini tidak boleh

var _student// ini boleh
var $student // ini boleh

                 // nma variable boleh duplikat       var    let     const   
                //                                     yes    no        no 
var studentScore = 100;
var studentScore = 200;
// klo kek gini nanti yang muncul yang terakhir di tulis, walaupun niat  nya yang pertama

const programName1 = 'JCWD'
const programName2 = 'JCDM'
// ini hasil nya berbeda, kalau penulisan const nya sama dia nanti ada garis merah nya(erroer)

                    // isi variabel bisa di rubah       yes   yes     no 
const examModule01Score =100;
examModule01Score = 80;
console.log(examModule01Score)
// hasil nya akan menjadi 80 karena yang terbaca yang terakhir 
                    //punya aturan scope                 no    yes   yes

const footballName = 'Timnas'
{
    const footballName = 'malay'
    console.log(footballName);
}
console.log(footballName)
// hasil dari console log nya berurutan 
// maka dari yang di atas tersebut 'malay' setelah itu 'timnas'