interface WHO {
    covidVaccination(): void;
}
interface UKMedical {
    minFee: number; // not allowed to define value
    physio(): void;
    dental(): void;
    emergency(): void;
}

interface USMedical {
    emergency(): void;
    ent(): void;
    cardio(): void;
}

interface IndMedical {
    pedia(): void;
    oncology(): void;
    emergency(): void;
}

class FortisHostipal implements UKMedical, USMedical, IndMedical, WHO {

    minFee: number = 10;
    covidVaccination(): void {
        console.log('FH --- covidVaccination');
    }

    ent(): void {
        console.log('FH --- ent service');
    }
    cardio(): void {
        console.log('FH --- cardio service');
    }
    emergency(): void {
        console.log('FH --- emergency service');
    }

    physio(): void {
        console.log('FH --- physio service');
    }
    oncology(): void {
        console.log('FH --- oncology service');
    }
    pedia(): void {
        console.log('FH --- pedia service');
    }
    dental(): void {
        console.log('FH --- denatl service');
    }
}

//let fh: FortisHostipal = new FortisHostipal();
// fh.dental();
// fh.emergency();
// fh.cardio();
// fh.ent();
// fh.oncology();


//Top Casting : child class object is refered by parent class referance variable.

let us: USMedical = new FortisHostipal();
us.cardio();