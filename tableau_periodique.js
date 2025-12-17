const atom = document.querySelector('.atom');
const elements = document.querySelectorAll('.periodic-table .element');


// const coucheCapacite = [2, 8, 18, 32, 50, 72, 98]; // Capacités réelles des couches K, L, M, N, O, P, Q 2n2

// Ordre de remplissage des sous-couches (nom, capacité max, type, couche)
const sousCouches = [
    { name: '1s', max: 2, sousCouche: 's', couche: 1 },
    { name: '2s', max: 2, sousCouche: 's', couche: 2 },
    { name: '2p', max: 6, sousCouche: 'p', couche: 2 },
    { name: '3s', max: 2, sousCouche: 's', couche: 3 },
    { name: '3p', max: 6, sousCouche: 'p', couche: 3 },
    { name: '4s', max: 2, sousCouche: 's', couche: 4 },
    { name: '3d', max: 10, sousCouche: 'd', couche: 3 },
    { name: '4p', max: 6, sousCouche: 'p', couche: 4 },
    { name: '5s', max: 2,   sousCouche: 's', couche: 5 },
    { name: '4d', max: 10, sousCouche: 'd', couche: 4 },
    { name: '5p', max: 6, sousCouche: 'p', couche: 5 },
    { name: '6s', max: 2, sousCouche: 's', couche: 6 },
    { name: '4f', max: 14, sousCouche: 'f', couche: 4 },
    { name: '5d', max: 10,  sousCouche: 'd', couche: 5 },
    { name: '6p', max: 6, sousCouche: 'p', couche: 6 },
    { name: '7s', max: 2, sousCouche: 's', couche: 7 },
    { name: '5f', max: 14, sousCouche: 'f', couche: 5 },
    { name: '6d', max: 10, sousCouche: 'd', couche: 6 },
    { name: '7p', max: 6, sousCouche: 'p', couche: 7 }
];




// **********************************************************************************************
                                    // Afficage de l'atome
// **********************************************************************************************
function afficherAtome(nombreElectrons, symbol, fullName, sousCouche) {
    // Nettoyage précédent
    atom.querySelectorAll('.orbit, .orbit-container').forEach(e => e.remove());

    // calcule du nombre d'électrons par sous-couche
    let electronSousCouches = [];
    let electronCouches = [];
    let electronsRestants = nombreElectrons;
    for (const sc of sousCouches) {
        const n = Math.min(sc.max, electronsRestants);
        for (let i = 0; i < n; i++) {
            electronSousCouches.push(sc.name);
            electronCouches.push(sc.couche);
        }
        electronsRestants -= n;
        if (electronsRestants <= 0) break;
    }

    // console.log(electronSousCouches);
    // console.log(electronCouches);
    let maxCouche = 0;
    for (let index = 0; index < electronCouches.length; index++) {
        maxCouche = Math.max(maxCouche, electronCouches[index]);
    }
    // console.log("maxCouche", maxCouche);

    // calcul du nombre d'électrons par couche
    const configuration = [];
    for (let i = 1; i <= maxCouche; i++) {
        // console.log("couche", i);
        if (electronCouches.includes(i)) {
            const electronCount = electronCouches.filter(c => c === i).length;
            configuration.push(electronCount);
            // console.log("  électrons", electronCount);
        
        }
    };
    
    // console.log(configuration);
    // console.log(configuration.reduce((a,b) => a+b,0), nombreElectrons);
 
    // création des orbites et des électrons
    for (let couche = 1; couche < maxCouche + 1; couche++) {
        let electronCount = configuration[couche- 1];

        // console.log(`Couche ${couche} : ${electronCount} électrons`);

        // Orbites
        // Rayon en % de .atom 
        const orbitRadiusPercent = (10 + couche * 10) * (0.55); 

        // Création de l'orbite
        const orbit = document.createElement('div');
        orbit.classList.add('orbit');
        orbit.style.width = orbit.style.height = `${orbitRadiusPercent * 2}%`;
        orbit.style.zIndex = `${100 - couche}`; // Pour que les orbites internes soient au-dessus des externes
        atom.appendChild(orbit);

        // Création du container d'électrons
        const orbitContainer = document.createElement('div');
        orbitContainer.classList.add('orbit-container');
        orbitContainer.style.width = orbitContainer.style.height = `${orbitRadiusPercent * 2}%`;
        orbitContainer.style.zIndex = `${100 - couche}`;
        // Vitesse différente par couche
        const vitesseBase = 3
        const vitesse = vitesseBase + couche * 2.5;
        orbitContainer.style.animation = `spin ${vitesse}s linear infinite`;

        // Ajoute le container AVANT de positionner les électrons 
        atom.appendChild(orbitContainer);

        let electronIndex = 0;

        for (let i = 0; i < nombreElectrons; i++) {
            if (electronCouches[i] === couche) {
                // console.log(`  Électron ${i + 1} : sous-couche ${electronSousCouches[i]}`);

                const electron = document.createElement('div');
                electron.classList.add('electron');
                electron.setAttribute('data-sous-couche', electronSousCouches[i] || '');

                const label = document.createElement('span');
                label.className = 'electron-label';
                label.textContent = electronSousCouches[i] || '';
                label.style.display = 'none';
                electron.appendChild(label);

                // console.log(electronCouches[i], electronSousCouches[i]);
                // console.log(electronCount , electronIndex);

                electronIndex++;

                const angle = (electronIndex / electronCount) * 2 * Math.PI;
                // Rayon en % du container (50% = centre, 100% = bord)
                const x = 50 + 50 * Math.cos(angle);
                const y = 50 + 50 * Math.sin(angle);
                // Décale de la moitié de la taille de l'électron sur la couche par rapport aux autres
                electron.style.left = `calc(${x}% - 0.6rem)`; // Décalage absolut pour le centre de l'électron
                electron.style.top = `calc(${y}% - 0.6rem)`;
                orbitContainer.appendChild(electron);

                // Listeners pour pause/hover (optionnel)
                electron.addEventListener('mouseenter', () => {
                    orbitContainer.classList.add('paused');
                    electron.classList.add('highlighted');
                    label.style.display = 'block';
                });
                electron.addEventListener('mouseleave', () => {
                    orbitContainer.classList.remove('paused');
                    electron.classList.remove('highlighted');
                    label.style.display = 'none';
                });

                electron.addEventListener('click', () => {
                    const sousCouche = electron.getAttribute('data-sous-couche');
                    const couche = sousCouche.match(/\d+/) ? sousCouche.match(/\d+/)[0] : '?';
                    let energyValue = null;
                    // Condition pour éviter NaN si couche non trouvée
                    if (!isNaN(Number(couche))) {
                        const n = Number(couche);
                        const sc = electronSousCouches[i].replace(/[0-9]/g, ''); // s, p, d, f
                        const configComplete = sousCouches.map(scItem => {
                            const occ = electronSousCouches.filter(x => x === scItem.name).length;
                            return { ...scItem, occupancy: occ };
                        });

                        const Zeff = calculerZeff(nombreElectrons, n, sc, configComplete);
                        energyValue = -13.6 * (Zeff ** 2) / (n ** 2);
                        console.log(`Énergie de l'électron (${sousCouche}, n=${couche}) : ${energyValue.toFixed(2)} eV`);  
                        }

                

                    electron.energyValue = energyValue;

                    if (!window.selectedElectron) {
                        // Première sélection : applique les effets visuels
                        window.selectedElectron = electron;
                        electron.classList.add('highlighted');
                        electron.querySelector('.electron-label').style.display = 'block';
                        // Pause sur le bon container
                        electron.closest('.orbit-container').classList.add('paused');
                    } else if (window.selectedElectron !== electron) {
                        // Transition : retire les effets de l'ancien électron
                        window.selectedElectron.classList.remove('highlighted');
                        window.selectedElectron.querySelector('.electron-label').style.display = 'none';
                        window.selectedElectron.closest('.orbit-container').classList.remove('paused');
                        showTransitionOverlay(window.selectedElectron, electron, electron.energyValue - window.selectedElectron.energyValue);
                        window.selectedElectron = null;
                    }
                });
            }

            // Listeners pour pause sur orbite
            orbit.addEventListener('mouseenter', () => {
                orbitContainer.classList.add('paused');
                orbitContainer.querySelectorAll('.electron-label').forEach(lab => lab.style.display = 'block');
            });
            orbit.addEventListener('mouseleave', () => {
                orbitContainer.classList.remove('paused');
                orbitContainer.querySelectorAll('.electron-label').forEach(lab => lab.style.display = 'none');
            });
            orbitContainer.addEventListener('mouseenter', () => {
                orbitContainer.classList.add('paused');
            });
            orbitContainer.addEventListener('mouseleave', () => {
                orbitContainer.classList.remove('paused');
            });
        };
    }
    // affichage du symbole
    const nucleus = document.getElementById('nucleus-text')
    nucleus.innerText = symbol

    // affichage des informations sur l'atome
    const informations = document.getElementById('atome-info')
    informations.innerText = `Voici la représentation animée du modèle de Rutherford-Bohr de l'atome : ${fullName} et ses ${nombreElectrons} électrons`

}




// Écouteur sur chaque élément et déclanchement de chacun des atomes
elements.forEach(element => {
    element.addEventListener('click', () => {
        const atomicNumber = parseInt(element.getAttribute('data-atomic-number'));
        const fullName = element.getAttribute('data-full-name')
        const symbol = element.innerText.split('\n')[1];
        console.log(atomicNumber)
        console.log(symbol)
        console.log(fullName)
        afficherAtome(atomicNumber, symbol, fullName);
    });
});


// calcul de Zeff avec la méthode de Slater
// Z : numéro atomique
// couche : numéro de la couche (1, 2, 3, ...)
// sousCouche : type de la sous-couche ('s', 'p', 'd', 'f')
// configuration : tableau des sous-couches déjà remplies [{name: '1s', max: 2, sousCouche: 's', couche: 1, occupancy: 2}, ...]
function calculerZeff(Z, couche, sousCouche, configuration) {
    let S = 0; // écran total
    const n = couche;

    // On parcourt toutes les sous-couches déjà remplies
    for (let sc of configuration) {
        const n_i = sc.couche;
        const electrons = sc.occupancy;

        if (electrons === 0) continue;

        if (sc.couche === n) {
            // Même couche (ns, np) : 0.35 sauf si 1s (alors 0.30)
            if (sousCouche === 's' || sousCouche === 'p') {
                if (n === 1) {
                    S += (electrons - 1) * 0.30;
                } else {
                    S += (electrons - 1) * 0.35;
                }
            }
            // Pour d et f : règle spéciale, tous les électrons de la même couche comptent 0.35
            else if (sousCouche === 'd' || sousCouche === 'f') {
                S += (electrons - 1) * 0.35;
            }
        }
        else if (sc.couche === n - 1) {
            // Couche juste en dessous
            if (sousCouche === 's' || sousCouche === 'p') {
                S += electrons * 0.85;
            } else {
                // d ou f → tous les électrons de n-1 comptent 1.00
                S += electrons * 1.00;
            }
        }
        else if (sc.couche < n - 1) {
            // Couches encore plus internes
            S += electrons * 1.00;
        }
    }

    return Z - S;


}



// **********************************************************************************************
// Fonction pour convertir une longueur d'onde visible (nm) en couleur hex
// **********************************************************************************************

// Source : https://stackoverflow.com/questions/1472514/convert-light-wavelength-in-nanometers-to-a-color fallait pas abuser non plus on ne va pas réinventer la roue
function wavelengthToColor(wavelength) {
    let R = 0, G = 0, B = 0;
    if (wavelength >= 380 && wavelength < 440) {
        R = -(wavelength - 440) / (440 - 380);
        G = 0;
        B = 1;
    } else if (wavelength >= 440 && wavelength < 490) {
        R = 0;
        G = (wavelength - 440) / (490 - 440);
        B = 1;
    } else if (wavelength >= 490 && wavelength < 510) {
        R = 0;
        G = 1;
        B = -(wavelength - 510) / (510 - 490);
    } else if (wavelength >= 510 && wavelength < 580) {
        R = (wavelength - 510) / (580 - 510);
        G = 1;
        B = 0;
    } else if (wavelength >= 580 && wavelength < 645) {
        R = 1;
        G = -(wavelength - 645) / (645 - 580);
        B = 0;
    } else if (wavelength >= 645 && wavelength <= 750) {
        R = 1;
        G = 0;
        B = 0;
    }
    // Intensity correction
    let factor = 1;
    if (wavelength >= 380 && wavelength < 420) {
        factor = 0.3 + 0.7 * (wavelength - 380) / (420 - 380);
    } else if (wavelength >= 700 && wavelength <= 750) {
        factor = 0.3 + 0.7 * (750 - wavelength) / (750 - 700);
    }
    R = Math.round(R * 255 * factor);
    G = Math.round(G * 255 * factor);
    B = Math.round(B * 255 * factor);
    return `rgb(${R},${G},${B})`;
}

// Interpolation linéaire entre deux couleurs [r,g,b]
function interpolateColor(c1, c2, t) {
    const r = Math.round(c1[0] + (c2[0] - c1[0]) * t);
    const g = Math.round(c1[1] + (c2[1] - c1[1]) * t);
    const b = Math.round(c1[2] + (c2[2] - c1[2]) * t);
    return `rgb(${r},${g},${b})`;
}

const nucleus = document.querySelector('.nucleus');
nucleus.style.cursor = 'pointer';
nucleus.addEventListener('click', () => {
    if (window.selectedElectron) {
        const E_initial = window.selectedElectron.energyValue;
        window.selectedElectron.classList.remove('highlighted');
        window.selectedElectron.querySelector('.electron-label').style.display = 'none';
        window.selectedElectron.closest('.orbit-container').classList.remove('paused');
        showTransitionOverlay(window.selectedElectron, null, 0 - E_initial);
        window.selectedElectron = null;
    }
});

// **********************************************************************************************
//                              Affichage des overlay 
// **********************************************************************************************

// information sur le spectre
function spectreInfo(lambdaNum) {
    let spectre = "";

    if (lambdaNum < 0.01) {
        spectre = "Rayons gamma (γ)";
    } else if (lambdaNum < 10) {
        spectre = "Rayons X";
    } else if (lambdaNum < 380) {
        spectre = "Ultraviolet";
    } else if (lambdaNum <= 750) {
        spectre = "Lumière Visible";
    } else if (lambdaNum <= 1e6) {
        spectre = "Infrarouge";
    } else if (lambdaNum <= 1e9) {
        spectre = "Micro-ondes";
    } else {
        spectre = "Ondes radio";
    }

    return spectre;
}

//  Overlay de l'atome
function showAtom() {
    document.getElementById('atom-overlay').style.display = 'flex';
}

function hideAtom() {
    document.getElementById('atom-overlay').style.display = 'none';
}

document.getElementById('close-atom-btn').addEventListener('click', hideAtom);
document.getElementById('close-electron-btn').onclick = function() {
    document.getElementById('electron-overlay').style.display = 'none';
    window.selectedElectron = null;
};

// Sélection de l'élement
document.querySelectorAll('.periodic-table .element').forEach(el => {
    el.addEventListener('click', function() {
        showAtom();
    });
});

// Overlay de la transition électronique
function showTransitionOverlay(electron1, electron2, deltaE) {
    let sensdeTransition = 'inconnue';
    if (deltaE >= 0) {
        sensdeTransition = 'émission';
    } else {
        sensdeTransition = 'absorption';
    }
    let deltaEAbs = Math.abs(deltaE);
    let couleur = '#fff';
    let lambda = '?';

    // Récupération des infos des électrons
    const getInfo = (el) => {
        if (!el) return 'Ejecté (∞)';
        const sousCouche = el.getAttribute('data-sous-couche') || '?';
        const couche = sousCouche.match(/\d+/) ? sousCouche.match(/\d+/)[0] : '?';
        return `Électron (<b>${sousCouche}</b>, n=${couche})`;
    };

    // Calcul de la longueur d’onde
    // Conversion eV to Joules
    const E_J = deltaEAbs * 1.602e-19; 
    // Formule de Planck-Einstein : E = h * c / λ
    const h = 6.626e-34;
    // Vitesse de la lumière en m/s
    const c = 2.998e8;
    // Longueur d'onde en mètres
    // λ = h * c / E
    const lambda_m = (h * c) / E_J;
    // Conversion en autres unités
    if (lambda_m >= 1e-3) lambda = `${(lambda_m * 1e3).toFixed(2)} mm`;
    else if (lambda_m >= 1e-6) lambda = `${(lambda_m * 1e6).toFixed(2)} µm`;
    else if (lambda_m >= 1e-9) lambda = `${(lambda_m * 1e9).toFixed(2)} nm`;
    else if (lambda_m >= 1e-10) lambda = `${(lambda_m * 1e10).toFixed(2)} Å`;
    else if (lambda_m >= 1e-12) lambda = `${(lambda_m * 1e12).toFixed(2)} pm`;
    
    


    console.log("Longueur d'onde (m) :", lambda_m);

    // Calcul de la couleur
    const lambdaNum = lambda_m * 1e9;
    if (lambdaNum >= 380 && lambdaNum <= 750) {
        couleur = wavelengthToColor(lambdaNum);

    } else if (lambdaNum < 380) {
        const minLambdaLow = 6.581558020945737e-9, maxLambdaLow = 379;
        const t = Math.log(lambdaNum / minLambdaLow) / Math.log(maxLambdaLow / minLambdaLow);
        couleur = interpolateColor([238,234,255], [128,0,255], t);

    } else {
        const minIR = 751, maxIR = 923;
        const t = Math.log(lambdaNum / minIR) / Math.log(maxIR / minIR);
        couleur = interpolateColor([255,0,0], [32,0,0], t);
    }
        
    // Infos sur le spectre
    const spectre = spectreInfo(lambdaNum);

    document.getElementById('electron-energy-text').innerHTML =
        `<div style="margin-bottom:1rem;">
            <b>Transition :</b><br>
            ${getInfo(electron1)} &rarr; ${getInfo(electron2)}
        </div>

        ΔE = <b>${deltaEAbs.toFixed(2)} eV</b><br>
        λ = <b>${lambda}</b><br><br>
        Cette transition est une <b>${sensdeTransition}</b><br>
        D'un rayonnement <b>${spectre}</b>.`;
        ;
    document.getElementById('electron-color-square').style.background = couleur;
    document.getElementById('electron-overlay').style.display = 'flex';

    }


document.getElementById('choose-new-electron-btn').onclick = function() {
    if (window.selectedElectron) {
        window.selectedElectron.classList.remove('highlighted');
        window.selectedElectron.querySelector('.electron-label').style.display = 'none';
        window.selectedElectron.closest('.orbit-container').classList.remove('paused');
    }
    window.selectedElectron = null;
    document.getElementById('electron-overlay').style.display = 'none';
};

