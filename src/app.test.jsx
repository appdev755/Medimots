import {render,screen,fireEvent,cleanup} from '@testing-library/react'
import App,{norm} from './App.jsx'
import {MODES} from './data.js'
beforeEach(()=>localStorage.clear()); afterEach(cleanup)
const btn=n=>screen.getByRole('button',{name:n})
const coins=()=>screen.getByText(/🪙/).textContent
const answer=v=>{fireEvent.change(screen.getByRole('textbox'),{target:{value:v}});fireEvent.click(btn('Valider'))}
const open=(m,l=1)=>{fireEvent.click(btn(new RegExp(m)));fireEvent.click(btn(String(l)))}
test('normalisation',()=>{expect(norm('β-hCG')).toBe('bhcg');expect(norm('Ghréline')).toBe('ghreline');expect(norm('œdème')).toBe('oedeme')})
test('données complètes FR/EN',()=>{for(const [k,m] of Object.entries(MODES))for(const q of m.levels){expect(q.a.length).toBeGreaterThan(0);for(const l of ['fr','en']){expect(q.h[l].length).toBeGreaterThan(5);expect(q.e[l].length).toBeGreaterThan(5)}}})
test('menu: 6 modes',()=>{render(<App/>);for(const n of ['Maladies','Signes cliniques','Symptômes','Urgences','Hormones','Révision'])expect(btn(new RegExp(n))).toBeTruthy()})
test('bonne réponse +5, explication, sauvegarde',()=>{render(<App/>);open('Hormones');answer('DOPAMINE');expect(screen.getByText(/\+5 pièces/)).toBeTruthy();expect(coins()).toContain('5');expect(JSON.parse(localStorage.getItem('medimots_v1')).coins).toBe(5)})
test('mauvaise réponse: aucune pièce',()=>{render(<App/>);open('Hormones');answer('xyz');expect(screen.getByText(/réessaie/)).toBeTruthy();expect(coins()).toContain('0')})
test('variantes hCG',()=>{for(const v of ['hCG','β-hCG','bhcg']){localStorage.clear();render(<App/>);open('Hormones');fireEvent.click(btn('Valider'));answer('dopamine');fireEvent.click(btn('Suivant'));answer(v);expect(screen.getByText(/\+5/)).toBeTruthy();cleanup()}})
test('aide sans pièces: refus, solde intact',()=>{render(<App/>);open('Hormones');fireEvent.click(btn(/Lettre/));expect(screen.getByText(/insuffisantes/)).toBeTruthy();fireEvent.click(btn(/Réponse/));expect(coins()).toContain('0')})
test('aide avec pièces: lettre 50, réponse 100, jamais négatif',()=>{localStorage.setItem('medimots_v1',JSON.stringify({coins:160}));render(<App/>);open('Hormones');fireEvent.click(btn(/Lettre/));expect(screen.getByRole('textbox').value).toBe('d');expect(coins()).toContain('110');fireEvent.click(btn(/Réponse/));expect(screen.getByRole('textbox').value).toBe('dopamine');expect(coins()).toContain('10');fireEvent.click(btn(/Réponse/));expect(coins()).toContain('10')})
test('mélanger et retour',()=>{render(<App/>);open('Hormones');fireEvent.click(btn('D'));fireEvent.click(btn('⌫'));fireEvent.click(btn(/Mélanger/));expect(screen.getByRole('textbox').value).toBe('')})
test('rejouer un niveau ne redonne pas de pièces',()=>{render(<App/>);open('Hormones');answer('dopamine');fireEvent.click(btn('Suivant'));fireEvent.click(btn('← Retour'));fireEvent.click(btn(/1 ✓/));answer('dopamine');expect(coins()).toContain('5')})
test('tous les niveaux de chaque mode jouables + badges + persistance',()=>{for(const [k,m] of Object.entries(MODES)){localStorage.clear();render(<App/>);fireEvent.click(btn(new RegExp(m.fr)));fireEvent.click(btn('1'));m.levels.forEach(q=>{answer(q.a[0]);expect(screen.getByText(/\+5|Bravo/)).toBeTruthy();fireEvent.click(btn('Suivant'))});expect(JSON.parse(localStorage.getItem('medimots_v1')).done[k].length).toBe(m.levels.length);cleanup()}
 render(<App/>);open('Hormones');answer('dopamine');cleanup();render(<App/>);expect(coins()).toContain('5');expect(screen.getByTestId('badges').textContent).toContain('🥉')})
test('langue EN',()=>{render(<App/>);fireEvent.click(btn('EN'));expect(screen.getByText(/knowledge for life/)).toBeTruthy();expect(btn(/Hormones/)).toBeTruthy()})
test('sauvegarde corrompue: pas d’écran blanc',()=>{localStorage.setItem('medimots_v1','{oops');render(<App/>);expect(screen.getByText('MOTS')).toBeTruthy()})
