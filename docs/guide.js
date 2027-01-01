// These guides use relative assets so a local copy works without a server.
const docs={
 win:'https://docs.docker.com/desktop/setup/install/windows-install/',
 mac:'https://docs.docker.com/desktop/setup/install/mac-install/',
 settings:'https://docs.docker.com/desktop/settings-and-maintenance/settings/',
 wsl:'https://learn.microsoft.com/en-us/windows/wsl/basic-commands',
 wslDocker:'https://docs.docker.com/desktop/features/wsl/',
 vmm:'https://docs.docker.com/desktop/features/vmm/'
};
function outside(url,label){
 return '<a class="external" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+icon('external')+'</a>';
}
function fold(rows){
 return '<div class="questions">'+rows.map(([q,a])=>'<details><summary>'+q+'<span></span></summary><div>'+a+'</div></details>').join('')+'</div>';
}
function commands(code,label='PowerShell'){
 return '<div class="code-box"><div><small>'+label+'</small><button data-copy aria-label="Copy '+label+'"><span aria-live="polite">Copy</span>'+icon('copy')+'</button></div><pre><code>'+code+'</code></pre></div>';
}
function steps(rows){
 return '<ol class="steps">'+rows.map(([title,body])=>'<li><h3>'+title+'</h3><div>'+body+'</div></li>').join('')+'</ol>';
}
function rows(items) {
 return '<dl class="facts">'+items.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>';
}
function tip(title,body){
 return '<aside class="tip"><strong>'+title+'</strong><p>'+body+'</p></aside>';
}
function picture(name,text){
 return '<figure class="manual-figure">'+shot(name,text)+'<figcaption>'+text+'</figcaption></figure>';
}
const version = document.querySelector('[data-version]').textContent;
const platforms = [
 {id:'windows', name:'Windows x64', title:'Windows', chip:'Intel or AMD · WSL 2', icon:'windows',
  file:'OmiNovo-Studio-Setup-'+version+'-x64.exe', size:'104 MB', verification:'Unsigned installer'},
 {id:'silicon', name:'Mac · Apple silicon', title:'Mac with Apple silicon', chip:'Apple M-series · arm64', icon:'apple',
  file:'OmiNovo-Studio-'+version+'-mac-arm64.dmg', size:'120 MB', verification:'Signed and notarized'},
 {id:'intel', name:'Mac · Intel', title:'Mac with Intel', chip:'Intel processor · x64', icon:'apple',
  file:'OmiNovo-Studio-'+version+'-mac-x64.dmg', size:'126 MB', verification:'Signed and notarized'}
];

function windowsSteps(){
 return [
  ['Check your PC','<p>Use a 64-bit Intel or AMD computer with hardware virtualization enabled. Check the '+outside(docs.win,'Docker Desktop requirements')+' for your Windows version.</p>'],
  ['Set up WSL 2','<p>In PowerShell, run <code>wsl --version</code>. If the WSL version is 2.1.5 or later, continue to Docker Desktop.</p>'+
   fold([
    ['WSL is missing','<p>Open PowerShell as administrator. Run the command below and restart Windows. You can use Docker Desktop without installing Ubuntu.</p>'+commands('wsl --install --no-distribution')+'<p>'+outside(docs.wsl,'Microsoft WSL commands')+'</p>'],
    ['WSL needs an update','<p>Update WSL and check the version again. Restart if prompted.</p>'+commands('wsl --update\nwsl --version')]
   ])],
  ['Start Docker Desktop','<p>Install '+outside(docs.win,'Docker Desktop for Windows')+' for x86_64. Use the WSL 2 backend with Linux containers. Wait for the engine to start.</p>'+
   '<p>In a regular PowerShell window, run this command. A connected engine should report <code>linux/amd64</code>.</p>'+
   commands("docker version --format '{{.Server.Os}}/{{.Server.Arch}}'")+
   '<p>If you have <a href="#documentation/windows-tools">Docker Check 1.3</a>, you can use it to check all four prerequisites, including file sharing.</p>'],
  ['Choose an installation folder','<p>Run the installer shown above. Choose an empty folder such as <code>D:\\OmiNovo Studio</code>. Keep projects outside it.</p>'+
   '<p>On a fresh setup, Studio places the app in <code>Application</code> and uses a sibling <code>Data</code> folder when writable. Upgrades can retain earlier locations.</p>'+
   fold([['Will this also move Docker images to D?','<p>Docker manages its own disk. Before installing modules, open Docker Desktop → <b>Settings → Resources → Advanced</b> and check <b>Disk image location</b> if available. Studio’s <b>Check drive</b> only checks free space. See '+outside(docs.wslDocker,'Docker storage on Windows')+'.</p>']])]
 ];
}

function macSteps(arm){
 return [
  ['Identify your Mac','<p>Open the Apple menu → <b>About This Mac</b>. '+
   (arm?'An Apple M-series chip uses the <b>arm64</b> installer. If you see Intel, switch to the <a href="#installation/intel">Intel guide</a>.':
   'An Intel processor uses the <b>x64</b> installer. If you see an Apple M-series chip, switch to the <a href="#installation/silicon">Apple silicon guide</a>.')+'</p>'],
  ['Start Docker Desktop','<p>Check the requirements and install '+outside(docs.mac,'Docker Desktop for '+(arm?'Apple silicon':'Intel Mac'))+'. Open Docker from Applications and wait for the engine to start.</p>'],
  ...(arm?[['Check Intel image support','<p>The Studio app is built for Apple silicon. Its seven analysis modules use <code>linux/amd64</code> images. For the first test, open Docker Desktop → <b>Settings → General</b>. If available, choose <b>Apple Virtualization framework</b> and enable <b>Use Rosetta for x86_64/amd64 emulation</b>. Apply changes and restart Docker.</p>'+
   '<p>See '+outside(docs.settings,'Docker settings')+' for availability and '+outside(docs.vmm,'virtual machine options')+' for alternatives.</p>']]:[]),
  ['Install from the disk image','<p>Open the <code>.dmg</code> shown above. Drag <b>OmiNovo Studio</b> to <b>Applications</b>, wait for the copy to finish and eject the disk image. Launch Studio from Applications.</p>'+
   '<p>If macOS blocks the app, keep your security settings in place and contact the developer with the exact message.</p>']
 ];
}

function setupSteps(){
 return [
  ['Activate Studio','<p>Choose <b>Activate</b> and enter your workshop or academic key. To apply for a key, choose <b>Request license</b>. Approved applicants receive a code by email.</p>'+
   fold([['View the activation window',picture('activation','OmiNovo Studio · Request license and Activate')]])],
  ['Review the data folder','<p>In <b>Settings → Storage</b>, check <b>Data folder</b>. Keep the suggested location or choose <b>Change</b>. Open <b>Storage details</b> to see your download cache, reference data and temporary files.</p>'+
   '<p>You choose the project folder when creating a project. See <a href="#documentation/storage">Storage &amp; project files</a>.</p>'],
  ['Install the engine and references','<p>Keep Docker Desktop running. Open <b>Settings → Environment</b> and select <b>Install and test</b>. If the modules are already present, use <b>Verify and test</b>. Check that all nine tests pass.</p>'+
   '<p>Under reference data, select <b>Install recommended</b> if offered. A pack marked <b>Installed</b> is ready. Add milk thistle only if you need it.</p>'+
   fold([['View a successful self-test',picture('test','Environment · All nine checks passed on a test installation')]])+
   '<p>If a test fails, see <a href="#documentation/help">troubleshooting</a>.</p>']
 ];
}

function installation(id){
 const current=platforms.find(p=>p.id===id)||platforms[0];
 const win=current.id==='windows',arm=current.id==='silicon';
 const message=arm?'Full analysis testing on Apple silicon is pending. ':'';
 const tabs=platforms.map(p=>'<a href="#installation/'+p.id+'" '+(p===current?'aria-current="page"':'')+'>'+icon(p.icon)+'<span>'+p.name+'</span></a>').join('');
 const storage=rows([['Engine download','2.13 GB'],['Docker images','8.4 GB'],['Core references','138 MB'],['Milk thistle','216 MB']]);
 return '<div class="wrap installation"><div class="page-title"><div class="kicker">Getting started</div><h1>Installation guide</h1>'+
  '<p>Choose your computer. These instructions are for participants with a preview copy.</p></div>'+
  '<nav class="systems" aria-label="Operating system">'+tabs+'</nav>'+
  '<div class="reading"><aside class="install-side"><div class="aside-block"><h3>Before you start</h3>'+
  '<p>Connect to the internet for activation and initial setup.</p>'+storage+
  '<p>Milk thistle is optional. Allow extra space for projects and temporary files.</p>'+
  '<a class="link" href="#documentation/help">Troubleshooting '+icon('arrow')+'</a></div></aside>'+
  '<article class="article"><h2>'+current.title+'</h2><p class="sub">'+current.chip+'</p>'+
  '<div class="installer"><div><strong>Studio '+version+' · Preview</strong><span>'+current.size+' · '+current.verification+'</span></div>'+
  '<code>'+current.file+'</code><p>'+message+'Public downloads are pending. <a href="#about/release">Release status</a></p></div>'+
  steps([...(win?windowsSteps():macSteps(arm)),...setupSteps()])+'</article></div></div>';
}
function referencePages(){
 return [
  ['inputs','Input files',()=>'<p class="lead">Choose a starting point based on the files you have.</p>'+rows([
   ['RNA-seq','A raw gene count table and sample metadata. For an external analysis, import an edgeR or DESeq2 result table. Add the matching expression values for a heatmap.'],
   ['ChIP-seq','Processed BED or BED.gz intervals, with matched control assignments when available. Check how reads or fragments were recorded.'],
   ['ATAC-seq','Processed BED or BED.gz intervals. Record the genome build and whether the Tn5 shift has already been applied.'],
   ['Motif analysis','Peak results, regions of interest, promoters or FASTA sequences. Use a source with coordinates to map hits back to the genome.'],
   ['Integrated analysis','Saved result sets from compatible projects. Match gene identifiers, reference builds and conditions before combining them.'],
   ['Heatmap Maker','One CSV with a row identifier and numeric data columns.'],
   ['ID Converter','Rice RAP-DB and MSU identifiers, pasted or opened as a list.']
  ])+tip('Starting from raw reads','Prepare read alignments and counts or intervals upstream. Studio workflows begin with processed inputs.')],
  ['references','Reference data',()=>'<p class="lead">Use the genome and annotation that match the source files.</p>'+rows([
   ['Rice','Oryza sativa, IRGSP-1.0. Expression counts and peak annotations can use different identifier systems. Inspect mappings between RAP-DB and MSU before combining results.'],
   ['Milk thistle','Silybum marianum. Install the optional reference pack in Settings → Environment before using this reference.'],
   ['GO enrichment','Check the gene annotation source and the mapping summary. With background set to None, enrichment uses the eligible annotation universe. A custom background changes which genes can be drawn.'],
   ['Motif libraries','Choose a database that fits the question. Review library and run details when comparing motif IDs.']
  ])+'<h3>Check a reference</h3><p>Open <b>Settings → Environment</b>. A pack marked <b>Installed</b> is ready to use. To check its files again, open <b>More actions → Verify files</b>. In References, inspect the assigned genome and annotation for each assay. Record manual choices with the project.</p>'],
  ['methods','Methods & reproducibility',()=>'<p class="lead">Read the run history and the commands that produced a result.</p>'+rows([
   ['RNA-seq','edgeR and DESeq2 for count models. Review design, contrast, statistical test, fold-change threshold and multiple-testing correction for each run.'],
   ['Peak analysis','MACS2 for peak calling and IDR for replicate comparisons. Check the input type, controls, peak settings and threshold.'],
   ['Motif analysis','MEME Suite for motif discovery, enrichment, scanning, comparison and positional analysis. Record the sequence window, library and background.'],
   ['Gene sets','Review annotation mappings, gene universe and GO term selection. For semantic grouping, inspect the representative terms and their members.']
  ])+'<h3>Trace an analysis</h3><p>Open a saved run, then expand Console at the bottom of Studio. Inspect the command, script and execution log when available. Compare saved settings with any edits before rerunning.</p><p>Use About in Studio for the relevant package versions. Cite the tools and datasets used alongside the <a href="#about/cite">software citation</a>.</p>'],
  ['storage','Storage & project files',()=>'<p class="lead">Open Settings → Storage to review where Studio saves data.</p><p>Use <b>Change</b> next to <b>Data folder</b> to set one location for <code>Downloads</code>, <code>References</code> and <code>Temp</code>. Open <b>Storage details</b> to check the actual paths. Earlier versions may use separate locations, even after reinstalling.</p>'+rows([
   ['New projects','The initial folder for the project picker. Confirm the actual destination when creating a project. Existing projects stay in place.'],
   ['Download cache','Temporary storage for module and reference downloads, including interrupted transfers.'],
   ['Reference data','Verified local copies of installed reference packs. The previous copies remain when switching locations.'],
   ['Temporary files','Scratch space for local analysis, table preparation, previews and tests.'],
   ['Docker disk','Docker Desktop manages its virtual disk separately. Check drive includes the selected drive in capacity checks.']
  ])+'<h3>Move a project</h3><p>Save and close it first. Copy the entire project folder, including the <code>.ominovo</code> document and its analysis folders. Reopen the copy and locate external inputs if prompted. Legacy <code>.ominovo.json</code> documents can still be opened.</p>'+
   '<h3>Remove Studio</h3><p>Back up projects and keep them outside the app folder. On Windows, see <a href="#documentation/windows-tools">Windows utilities</a> for optional cleanup.</p>'+
   '<p>On Mac, you can remove the app in Finder. To reclaim space from analysis modules first, follow the steps below.</p>'+
   fold([['Mac removal steps','<p>With Docker Desktop running, open <b>Settings → Environment → Maintenance &amp; Recovery</b>. Use <b>Remove analysis modules</b> only if other users of this release no longer need them. You can also clear the download cache.</p><p>Quit Studio. Move <b>OmiNovo Studio</b> from Applications to the Trash. Reference data, license information and projects can remain on disk. If you need help removing them, contact the developer.</p>']])],
  ['windows-tools','Windows utilities',()=>'<p class="lead">Two optional tools for Windows x64. You can install and use Studio without them.</p>'+
   '<h3>Docker Check 1.3</h3><code class="utility-file">OmiNovo-Docker-Check-1.3.zip</code><p>Before installing Studio, start Docker Desktop. Extract the ZIP and open the checker. Expect four passes for WSL 2, the Linux engine, a test container and file sharing.</p>'+
   '<p>The CPU and memory figures, when available, describe the Docker engine’s capacity. The check does not read project files. If a step fails, use <b>Copy report</b> and review it before sharing.</p>'+
   '<h3>Cleanup 1.0.2</h3><code class="utility-file">OmiNovo-Cleanup-Windows-x64.zip</code><p>To remove Studio or its data, save your projects and close Studio. Extract the ZIP outside the installation folder. Read the included instructions, then open <code>OmiNovo-Cleanup-x64.exe</code> from the Windows account that installed Studio.</p>'+
   '<p>Select only the items you intend to remove. Review the listed locations before confirming. Leave Docker Desktop running if you want to review installed analysis modules.</p>'+
   tip('Keeping your license','Leave both license options off for a routine cleanup. Resetting the device identity may require a new key and does not free the old registration.')+
   '<p>Both utilities are unsigned preview builds. Follow your institution’s software policy. If a tool is blocked, contact the developer.</p>'],
  ['help','Troubleshooting',()=>'<p class="lead">Start in Settings → Environment and expand the failed check.</p>'+fold([
    ['Docker is installed, but the engine is unavailable','<p>Start Docker Desktop and wait for its engine. Check that Linux containers are active. On Windows, use the server check in the <a href="#installation/windows">Windows guide</a>. A Docker CLI version alone only confirms the client.</p>'],
    ['There is no Ubuntu distribution on Windows','<p>Docker Desktop can run its WSL 2 backend without a separate Ubuntu installation. Check WSL and start Docker Desktop before running the test again.</p>'],
    ['A self-test fails on Apple silicon','<p>Check the <a href="#installation/silicon">Apple silicon settings</a> for AMD64 emulation. Restart Docker and use Verify and test. Record the failing check if the issue persists.</p>'],
    ['The engine reduced parallel samples','<p>Studio reduced the number of samples running at the same time to preserve available resources. Check the run summary and individual sample status before rerunning.</p>'],
    ['Can I reuse a license after cleanup?','<p>Keep the device identity if you want to reactivate with a valid key on the same computer. Resetting it creates a new device at activation and retains the previous registration on the server. Contact support if no seats remain.</p>'],
    ['What should I include in a support request?','<p>Send the Studio version, operating system, failed step and exact message to <a href="mailto:jchoi@inha.ac.kr">jchoi@inha.ac.kr</a>. Remove activation codes, personal information and private research data first.</p>']
   ])]
 ];
}
function projectPages(){
 return [
  ['studio','OmiNovo Studio',()=>'<p class="lead">A desktop workspace for researchers and students exploring expression, protein binding and chromatin accessibility.</p><p>Studio runs analyses on your computer using a local Docker engine. Each project keeps its results and analysis history. Students can follow a run in Console and inspect the underlying scripts.</p>'+rows([
    ['Developer','Janghyun Choi, Ph.D.'],['Project supervisor','Jinmi Yoon, Ph.D.'],['Affiliation','Department of Biological Sciences, Inha University'],['Contact','<a href="mailto:jchoi@inha.ac.kr">jchoi@inha.ac.kr</a>'],['Developer profile',outside('https://github.com/seq-jchoi-bio','seq-jchoi-bio on GitHub')]
   ])+'<p>The feature previews use simulated data or built-in examples. The desktop interface may vary by version.</p><p>For technical questions, see <a href="#documentation/help">troubleshooting</a> or contact the developer.</p>'],
  ['release','Release status',()=>'<p class="lead">OmiNovo Studio '+version+' is in testing. Public downloads are pending.</p>'+
   '<p>Already have a preview copy? Choose the guide for your computer.</p>'+
   rows(platforms.map(p=>['<a href="#installation/'+p.id+'">'+p.name+'</a>',
     '<code>'+p.file+'</code><br>'+p.size+' · '+p.verification+
     (p.id==='silicon'?'<br>Full analysis testing on Apple silicon is pending.':'')]))+
   '<h3>What changed in '+version+'?</h3><p>One data folder now holds downloads, references and temporary files. Existing storage settings are preserved. Installed reference packs now show their status directly.</p>'+
   '<p>Docker Check 1.3 and Cleanup 1.0.2 are <a href="#documentation/windows-tools">optional Windows utilities</a>. Mac users can run the self-test in Studio and follow the <a href="#documentation/storage">Mac removal instructions</a>.</p>'],
  ['cite','Cite OmiNovo',()=>'<p class="lead">Cite the version you used. This example is for the 1.0.1 preview.</p><p>Choi, J. (2027). <i>OmiNovo Studio</i> (Version 1.0.1, preview) [Computer software].</p>'+commands('@misc{ominovo2027,\n  author = {Janghyun Choi},\n  title = {{OmiNovo Studio}},\n  year = {2027},\n  note = {Computer software, version 1.0.1 (preview)}\n}','BibTeX')+'<a class="link" href="assets/OmiNovo-Studio.bib" download="OmiNovo-Studio.bib">Save BibTeX '+icon('down')+'</a><p>Cite the analysis methods, software packages and reference datasets used for your results. Package credits are available in About within Studio.</p>'],
  ['license','License & privacy',()=>'<p class="lead">Free for non-commercial academic research, education and personal learning.</p><p>The OmiNovo Studio Academic License permits teaching, workshops and publication of research results. Commercial use of the proprietary components is prohibited. Third-party software and data keep their own terms.</p><p><a href="assets/OMINOVO-LICENSE.txt" download="OMINOVO-LICENSE.txt">Save the academic license</a></p><h3>What leaves the computer?</h3><p>Analysis runs locally. License requests send your name, affiliation, email, position, intended use and consent record to the SmarLens service for review and administration. Activation sends your code and a random installation identifier. Module downloads use a signed certificate to confirm access.</p><p>These steps do not send research files. Workshop keys can be activated without submitting a personal profile. For access, corrections or deletion of registration information, email <a href="mailto:jchoi@inha.ac.kr">jchoi@inha.ac.kr</a>.</p><h3>Website hosting</h3><p>GitHub Pages hosts this website. GitHub logs visitor IP addresses for security. See <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" rel="noopener noreferrer" target="_blank">GitHub Pages data collection</a>.</p>']
 ];
}
function guide(area,part){
 if(area==='installation')return installation(part);
 // Old tutorial bookmarks open the same notice as the main menu.
 if(area==='tutorials'){
   return '<section class="wrap tutorial-notice" aria-labelledby="tutorial-title">'+
     '<div class="kicker">Coming soon</div><h1 id="tutorial-title">Tutorials</h1>'+
     '<p>We’re preparing step-by-step guides for each analysis in OmiNovo Studio.</p></section>';
 }
 let pages,heading;
 if(area==='documentation'){heading='Documentation';pages=referencePages()}
 else {heading='About';pages=projectPages()}
 const index=Math.max(0,pages.findIndex(p=>p[0]===part));
 const page=pages[index],next=pages[index+1];
 const address=id=>'#'+area+'/'+id;
 return '<div class="wrap reading library"><aside class="contents"><div class="aside-block"><div class="kicker">'+heading+'</div><nav class="chapter-links" aria-label="'+heading+' sections">'+pages.map(([id,title],i)=>'<a href="'+address(id)+'" '+(i===index?'aria-current="page"':'')+'>'+title+'</a>').join('')+'</nav></div></aside><article class="article"><h1>'+page[1]+'</h1>'+page[2]()+(next?'<div class="next"><a class="link" href="'+address(next[0])+'">Next · '+next[1]+icon('arrow')+'</a></div>':'')+'</article></div>';
}
