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
function platformSteps(id) {
 const win=id==='windows',arm=id==='silicon';
 const file='OmiNovo-Studio-'+(win?'Setup-1.0.0-x64.exe':'1.0.0-mac-'+(arm?'arm64':'x64')+'.zip');
 const start=win?[
  ['Check your Windows PC','<p>Use a 64-bit Intel or AMD PC that meets the current '+outside(docs.win,'Docker Desktop requirements')+'. Check that hardware virtualization is enabled. To check an existing WSL installation, open PowerShell and run <code>wsl --version</code>. Docker requires WSL 2.1.5 or later.</p>'],
  ['Set up WSL 2','<p>On a PC without WSL, open PowerShell as administrator and run the following command. It installs WSL without Ubuntu.</p>'+commands('wsl --install --no-distribution')+'<p>Restart Windows after the installation. If WSL was already installed, start here instead. Update WSL and check the version.</p>'+commands('wsl --update\nwsl --version')+'<p>'+outside(docs.wsl,'Microsoft WSL commands')+'</p>'],
  ['Start Docker Desktop','<p>Install '+outside(docs.win,'Docker Desktop for Windows')+' for x86_64. Select the WSL 2 backend and use Linux containers. Wait for the engine to start. In a regular PowerShell window, check the server.</p>'+commands("docker version --format '{{.Server.Os}}/{{.Server.Arch}}'")+'<p>Expect <code>linux/amd64</code>. If your instructor provided Docker Check, run it and look for four passed checks, including file sharing.</p>'+fold([['What if my C drive has limited space?', '<p>Before installing OmiNovo modules, check '+outside(docs.wslDocker,'Docker Desktop settings')+' under <b>Resources → Advanced</b>. Choose a disk image location on a larger drive if available. OmiNovo’s <b>Check drive</b> button checks free space only.</p>']])],
  ['Install OmiNovo Studio','<p>With your instructor’s validated copy, run <code>'+file+'</code>. Choose a dedicated application folder. For example, you can install to <code>D:\\OmiNovo Studio</code> and keep data in <code>D:\\OmiNovo_Data</code>.</p>']
 ]:[
  ['Identify your Mac','<p>Open the Apple menu and select <b>About This Mac</b>. '+(arm?'Look for an Apple chip, such as an M1, M2, M3 or M4. If you see an Intel processor, use the <a href="#installation/intel">Intel guide</a>.':'Look for an Intel processor. If you see an Apple M-series chip, use the <a href="#installation/silicon">Apple silicon guide</a>.')+'</p>'],
  ['Install Docker Desktop','<p>Check the system requirements and choose the '+outside(docs.mac,'Docker Desktop installer for '+(arm?'Apple silicon':'Intel chips'))+'. Open the disk image, move Docker to Applications and launch it. Wait for the engine to start.</p>'],
  ...(arm?[['Check Intel image support','<p>The Mac package targets Apple silicon. The seven analysis modules use <code>linux/amd64</code> images. In Docker Desktop, open <b>Settings → General</b>. For the first test, choose <b>Apple Virtualization framework</b> and enable <b>Use Rosetta for x86_64/amd64 emulation</b> if available. Apply the change and restart Docker.</p><p>This is a recommended setup. Performance can vary with emulation. See '+outside(docs.settings,'Docker settings')+' and '+outside(docs.vmm,'virtual machine options')+'.</p>']]:[]),
  ['Install OmiNovo Studio','<p>Extract <code>'+file+'</code>. Drag <b>OmiNovo Studio.app</b> to Applications and open it. Keep the project folder separate from the app.</p><p>The preview build has a local signature and has not been notarized. If macOS blocks it, contact your instructor or the developer.</p>']
 ];
 const common=[
  ['Activate your installation','<p>Open <b>Activate</b> to use a workshop or academic key. To apply for a key, use <b>Request license</b>, fill in your academic details and review the terms. Approved applicants receive a code by email.</p>'+fold([['View the activation window',picture('activation','OmiNovo Studio · Request license and Activate')]])],
  ['Choose your storage locations','<p>In <b>Settings → Storage</b>, choose a writable location outside the app folder. The <b>New projects</b> setting controls where the folder picker opens. Download cache, Reference data and Temporary files can share a parent folder. Studio creates separate subfolders.</p><p>The Docker disk has its own storage settings. See <a href="#documentation/storage">storage and project files</a>.</p>'],
  ['Install modules and check the environment','<p>In <b>Settings → Environment</b>, choose <b>Install and test</b>. An existing installation may show <b>Verify and test</b> instead. Keep Docker running and wait for <b>9 of 9 passed</b>. Install the reference packs you need in the same panel.</p>'+fold([['View a successful self-test',picture('test','Environment · All nine checks passed on a test installation')]])+'<p>If a test fails, see <a href="#documentation/help">troubleshooting</a>.</p>']
 ];
 return steps([...start,...common]);
}
const platforms=[
 ['windows','Windows','Windows x64','Intel or AMD · WSL 2','windows'],
 ['silicon','Mac · Apple silicon','macOS on Apple silicon','M-series processors · ARM64','apple'],
 ['intel','Mac · Intel','macOS on Intel','Intel processors · x64','apple']
];
function installation(id){
 const current=platforms.find(x=>x[0]===id)||platforms[0];
 const status=current[0]==='silicon'?'The ARM64 package has been inspected. A full analysis run on Apple silicon is pending. Public downloads are not yet available.':'Public downloads are pending. These steps are for participants who already have a preview copy from their instructor.';
 return '<div class="wrap installation"><div class="page-title"><div class="kicker">Getting started</div><h1>Installation guide</h1><p>Choose your computer to see its setup steps.</p></div>'+
 '<nav class="systems" aria-label="Operating system">'+platforms.map(item=>'<a href="#installation/'+item[0]+'" '+(item===current?'aria-current="page"':'')+'>'+icon(item[4])+'<span>'+item[1]+'</span></a>').join('')+'</nav>'+
 '<div class="reading"><aside class="install-side"><div class="aside-block"><h3>Before you start</h3><p>You will need an internet connection for activation and initial setup.</p>'+rows([['Engine download','2.13 GB'],['Docker images','8.4 GB'],['Core references','138 MB'],['Milk thistle','216 MB']])+'<p>Milk thistle is optional. Leave additional space for projects and temporary files.</p><a class="link" href="#documentation/help">Troubleshooting '+icon('arrow')+'</a></div></aside>'+
 '<article class="article"><h2>'+current[2]+'</h2><p class="sub">'+current[3]+'</p>'+tip('Version 1.0.0 · Pre-release',status+' <a href="#about/release">Release status</a>')+
 platformSteps(current[0])+'</article></div></div>';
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
  ])+'<h3>Check a reference</h3><p>Open Settings → Environment to install or verify reference packs. In References, inspect the assigned genome and annotation for each assay. Record manual choices with the project.</p>'],
  ['methods','Methods & reproducibility',()=>'<p class="lead">Read the run history and the commands that produced a result.</p>'+rows([
   ['RNA-seq','edgeR and DESeq2 for count models. Review design, contrast, statistical test, fold-change threshold and multiple-testing correction for each run.'],
   ['Peak analysis','MACS2 for peak calling and IDR for replicate comparisons. Check the input type, controls, peak settings and threshold.'],
   ['Motif analysis','MEME Suite for motif discovery, enrichment, scanning, comparison and positional analysis. Record the sequence window, library and background.'],
   ['Gene sets','Review annotation mappings, gene universe and GO term selection. For semantic grouping, inspect the representative terms and their members.']
  ])+'<h3>Trace an analysis</h3><p>Open a saved run, then expand Console at the bottom of Studio. Inspect the command, script and execution log when available. Compare saved settings with any edits before rerunning.</p><p>Use About in Studio for the relevant package versions. Cite the tools and datasets used alongside the <a href="#about/cite">software citation</a>.</p>'],
  ['storage','Storage & project files',()=>'<p class="lead">Keep the project document and run folders together when moving a study.</p>'+rows([
   ['New projects','The initial folder for the project picker. Confirm the actual destination when creating a project. Existing projects stay in place.'],
   ['Download cache','Temporary storage for module and reference downloads, including interrupted transfers.'],
   ['Reference data','Verified local copies of installed reference packs. The previous copies remain when switching locations.'],
   ['Temporary files','Scratch space for local analysis, table preparation, previews and tests.'],
   ['Docker disk','Docker Desktop manages its virtual disk separately. Check drive includes the selected drive in capacity checks.']
  ])+'<h3>Move a project</h3><p>Save and close it first. Copy the entire project folder, including the <code>.ominovo</code> document and its analysis folders. Reopen the copy and locate external inputs if prompted. Legacy <code>.ominovo.json</code> documents can still be opened.</p>'],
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
  ['release','Release status',()=>'<p class="lead">OmiNovo Studio 1.0.0 is in validation. Public downloads are pending.</p>'+rows([
   ['Windows x64','The preview installer targets Intel and AMD x64 computers. It is unsigned. Follow the <a href="#installation/windows">Windows setup guide</a> if you have a preview copy.'],
   ['Mac · Apple silicon','An ARM64 desktop package has been built. Running the Linux AMD64 analysis modules on Apple silicon still needs hardware validation. <a href="#installation/silicon">Review the setup</a>.'],
   ['Mac · Intel','The x64 application has been launched on Intel hardware. The Mac preview packages use local signatures and are not notarized. <a href="#installation/intel">Review the setup</a>.']
  ])+'<p>For a workshop, use the build supplied by your instructor. Follow institutional software policies and contact the developer if installation is blocked.</p>'],
  ['cite','Cite OmiNovo',()=>'<p class="lead">Include the Studio version in your methods section.</p><p>Choi, J. (2026). <i>OmiNovo Studio</i> (Version 1.0.0) [Computer software].</p>'+commands('@misc{ominovo2026,\n  author = {Janghyun Choi},\n  title = {{OmiNovo Studio}},\n  year = {2026},\n  note = {Computer software, version 1.0.0}\n}','BibTeX')+'<a class="link" href="assets/OmiNovo-Studio.bib" download="OmiNovo-Studio.bib">Save BibTeX '+icon('down')+'</a><p>Cite the analysis methods, software packages and reference datasets used for your results. Package credits are available in About within Studio.</p>'],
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
