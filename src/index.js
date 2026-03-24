let Nome = "Mario"
let xp = 9000
let Level = "Ferro"

if (xp <= 1000) {
    Level = "Ferro"}
    else if (xp > 1000 && xp <= 2000) {
        Level = "Bronze"}
        else if (xp > 2000 && xp <= 5000) {
            Level = "Prata"}
            else if (xp > 5000 && xp <= 7000) {
                Level = "Ouro"}
                else if (xp > 7000 && xp <= 8000) {
                    Level = "Platina"}
                    else if (xp > 8000 && xp <= 9000) {
                    Level = "Ascendente"}
                    else if (xp > 9000 && xp <= 10000) {
                        Level = "Imortal"}
                    else if (xp > 10000) {
                        Level = "Radiante"}



switch (Level) {
    case "ferro":
        console.log("O herói " + Nome + " está no nível " + Level)
        break
        case "bronze":
            console.log("O herói " + Nome + " está no nível " + Level)
            break
             case "Prata":
                console.log("O herói " + Nome + " está no nível " + Level)
            break
               case "Ouro":
                console.log("O herói " + Nome + " está no nível " + Level)
                break
                case "Platina":
                    console.log("O herói " + Nome + " está no nível " + Level)
                break
                case "Ascendente":
                    console.log("O herói " + Nome + " está no nível " + Level)
                    break
                    case "Imortal":
                        console.log("O herói " + Nome + " está no nível " + Level)
                    break
                    case "Radiante":
                        console.log("O herói " + Nome + " está no nível " + Level)
                        break
                        
                
                 
                  
}
do {
    console.log("O herói " + Nome + " está no nível " + Level)
    xp++
} while (xp <= 1000)
 


