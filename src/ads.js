// Espaces publicitaires et vidéos récompensées.
// Aucune pub n'est simulée : tant qu'aucun SDK n'est branché, showRewarded() renvoie false
// et AUCUNE récompense n'est donnée. Pour brancher une vraie régie (en vérifiant son
// éligibilité, le consentement et les règles pour les mineurs), renseignez ADS.provider
// avec un objet { showRewarded: async () => boolean } qui résout true UNIQUEMENT si la
// vidéo a été entièrement visionnée et confirmée.
export const ADS={label:'Espace publicitaire',provider:null,everyLevels:3}
export const showRewarded=async()=>{try{return ADS.provider?!!(await ADS.provider.showRewarded()):false}catch{return false}}
