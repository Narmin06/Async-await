/* TASK - 1
Məqsəd: Fetch API və Promise-lərin əsaslarını öyrənmək Nə etməli:
JSONPlaceholder API-dən bütün istifadəçiləri alın İstifadəçilərin siyahısını konsola çıxarın Xətaları düzgün işləyin
Kod nümunəsi: javascript// Sizin kodunuz buraya async function getAllUsers() { try { // 1. Fetch ilə məlumatları alın // 2. JSON formatına çevirin // 3. Konsola çıxarın } catch (error) { // 4. Xətaları işləyin } }
getAllUsers(); Gözlənilən nəticə: Konsol: 10 istifadəçinin məlumatları (ad, email, şəhər və s.)

*/

async function getAllUsers() { 
    try { 
        const melumatlar = await fetch("https://jsonplaceholder.typicode.com/users");     // 1. Fetch ilə məlumatları alın 
        if(!melumatlar.ok){
           throw new Error(`HTTP ${melumatlar.status}: ${melumatlar.statusText}`);
        }
        const users = await melumatlar.json();                                       // 2. JSON formatına çevirin 
        users.forEach(element => {                                                   // 3. Konsola çıxarın 
            console.log(`Ad: ${element.name}`);              
            console.log(`Email: ${element.email}`);
            console.log(`Şəhər: ${element.address}`);
            console.log();
        });
    } catch (error) {                                                               // 4. Xətaları işləyin 
         console.error("Xəta:", error.message);
    }
}

//getAllUsers();




/* TASK - 2
Məqsəd: Promise chaining-i öyrənmək Nə etməli:
İlk öncə istifadəçi ID=1-i alın Sonra həmin istifadəçinin yazılarını alın Hər yazının başlığını konsola çıxarın
Kod nümunəsi: javascriptfunction getUserPosts() { fetch('https://jsonplaceholder.typicode.com/users/1') .then(response => response.json()) .then(user => { console.log('İstifadəçi:', user.name); // Buraya yazıları almaq üçün növbəti fetch əlavə edin }) .then(posts => { // Yazıların başlıqlarını çıxarın }) .catch(error => { console.error('Xəta:', error); }); }
getUserPosts(); Gözlənilən nəticə: İstifadəçi: Leanne Graham Yazı başlıqları:
sunt aut facere repellat provident occaecati excepturi optio reprehenderit
qui est esse
ea molestias quasi exercitationem repellat qui ipsa sit aut ..
*/

function getUserPosts() {
    fetch('https://jsonplaceholder.typicode.com/users/1') 
    .then(melumatlar => melumatlar.json()) 
    .then(user => { console.log('İstifadəçi:', user.name);
        return fetch("https://jsonplaceholder.typicode.com/posts?userId=1")
        .then(melumatlar => melumatlar.json()) 
        .then(posts => posts.forEach(element => {
            console.log(`${element.title}`);
        })) 
    })
    .catch(error => {
            console.error('Xəta:', error.message);
    });
}

//getUserPosts()




/* TASK - 3 
Məqsəd: Promise.all() və async/await istifadəsini öyrənmək Nə etməli:
Eyni zamanda 3 fərqli ölkənin məlumatlarını alın: Azerbaijan, Turkey, Georgia Hər ölkənin adını, paytaxtını və əhalisini göstərin Ən çox əhalisi olan ölkəni tapın
Kod nümunəsi: javascript
async function compareCountries() { try { const countries = ['azerbaijan', 'turkey', 'georgia'];
    Promise.all() istifadə edərək paralel sorğular göndərin
    const results = await Promise.all([
        Buraya fetch sorğularını əlavə edin
    ]);
    Nəticələri işləyin və ən böyük əhalini tapın
    
} catch (error) {
    console.error('Xəta:', error);
}
compareCountries(); Gözlənilən nəticə: Ölkələr müqayisəsi: Azerbaijan - Paytaxt: Baku, Əhali: 10,139,177 Turkey - Paytaxt: Ankara, Əhali: 84,339,067 Georgia - Paytaxt: Tbilisi, Əhali: 3,714,000
Ən böyük əhali: Turkey (84,339,067)
*/

async function compareCountries() {
    try { 
        const countries = ['azerbaijan', 'turkey', 'georgia'];
        const results = await Promise.all(
            countries.map(name=> 
                fetch(`https://restcountries.com/v3.1/name/${name}`)
                .then(response => response.json())
                .then(data => data[0])
            )
        );
        results.forEach(element => {
            console.log(`${element.name.common} - Paytaxt: ${element.capital}, Əhali: ${element.population}`);
        })
        const maxPeople = [...results].sort((a, b) => b.population - a.population)[0];
        console.log(`Ən böyük əhali: ${maxPeople.name.common} (${maxPeople.population})`)
    } catch (error) {
    console.error('Xəta:', error);
    }
}

//compareCountries(); 




/* TASK - 4
Məqsəd: Xəta işləmə və təkrar cəhd mexanizmini öyrənmək Nə etməli:
Qarışıq istifadəçi ID-ləri ilə sorğu göndərin (bəziləri mövcud deyil) Uğurlu cavabları göstərin Uğursuz olanları 3 dəfə təkrar cəhd edin Son nəticəni göstərin
Kod nümunəsi: javascriptasync function fetchWithRetry(url, maxRetries = 3) { for (let attempt = 1; attempt <= maxRetries; attempt++) { try { const response = await fetch(url); if (!response.ok) { throw new Error(HTTP Error: ${response.status}); } return await response.json(); } catch (error) { console.log(Cəhd ${attempt} uğursuz: ${error.message}); if (attempt === maxRetries) { throw error; } // 1 saniyə gözləyin await new Promise(resolve => setTimeout(resolve, 1000)); } } }
async function fetchMultipleUsers() { const userIds = [1, 2, 999, 3, 888, 4]; // Bəzi ID-lər mövcud deyil
for (const id of userIds) {
    try {
        const user = await fetchWithRetry(`https://jsonplaceholder.typicode.com/users/${id}`);
        console.log(`✅ İstifadəçi ${id}: ${user.name}`);
    } catch (error) {
        console.log(`❌ İstifadəçi ${id}: Tapılmadı`);
    }
}
}
fetchMultipleUsers();
*/


async function fetchWithRetry(url, maxRetries = 3) {
     for (let attempt = 1; attempt <= maxRetries; attempt++) { 
        try { 
            const response = await fetch(url); 
            if (!response.ok) { 
                throw new Error(`HTTP Error: ${response.status}`); 
            }
            return await response.json();    
        }catch (error) {
            console.log(`Cəhd ${attempt} uğursuz: ${error.message}`);
            if (attempt === maxRetries) { throw error; }
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }
}

async function fetchMultipleUsers() { 
    const userIds = [1, 2, 999, 3, 888, 4]
    for (const id of userIds) {
        try {
            const user = await fetchWithRetry(`https://jsonplaceholder.typicode.com/users/${id}`);
            console.log(`✅ İstifadəçi ${id}: ${user.name}`);
        } catch (error) {
            console.log(`❌ İstifadəçi ${id}: Tapılmadı`);
        }
    }
}

//fetchMultipleUsers()








/* TASK - 5
Məqsəd: Real vaxt məlumatları və interval ilə işləmək Nə etməli: Bitcoin, Ethereum və Cardano qiymətlərini alın Hər 10 saniyədə qiymətləri yeniləyin Qiymət dəyişikliklərini izləyin və göstərin 1 dəqiqədən sonra monitorinqi dayandırın
*/

class CryptoMonitor {
    constructor() {
        this.previousPrices = {};  // Əvvəlki qiymətləri saxlayır
        this.intervalId = null;    // ID-ni izləyir
    }

    // API-dən cari qiymətləri alır
    async getCryptoPrices() {
        try {
            const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,cardano&vs_currencies=usd');
            return await response.json();
        } catch (error) {
            console.error('Qiymət alınarkən xəta:', error.message);
            return null;
        }
    }

    // Qiymətləri göstərir və dəyişiklikləri izləyir
    displayPrices(prices) {
        console.log('\n🔄 Kriptovalyuta Qiymətləri:');
        console.log('=============================');

        for (const [coin, data] of Object.entries(prices)) {
            const currentPrice = data.usd;
            const previousPrice = this.previousPrices[coin];

            let changeIndicator = '';
            if (previousPrice !== undefined) {
                if (currentPrice > previousPrice) {
                    changeIndicator = '📈 ↗️';
                } else if (currentPrice < previousPrice) {
                    changeIndicator = '📉 ↘️';
                } else {
                    changeIndicator = '➡️ =';
                }
            } else {
                changeIndicator = '(ilk dəyər)';
            }

            console.log(`${coin.toUpperCase()}: $${currentPrice} ${changeIndicator}`);
            this.previousPrices[coin] = currentPrice;
        }
    }


    async start() {
        console.log('💰 Kriptovalyuta monitoru başladı...');

        // İlk məlumatları alın
        const initialPrices = await this.getCryptoPrices();
        if (initialPrices) {
            this.displayPrices(initialPrices);
        }

        // Hər 10 saniyədə yeniləyin
        this.intervalId = setInterval(async () => {
            const prices = await this.getCryptoPrices();
            if (prices) {
                this.displayPrices(prices);
            }
        }, 10000);

        // 1 dəqiqə sonra dayandır
        setTimeout(() => {
            this.stop();
        }, 60000);
    }

    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            console.log('\n⏹️ Monitorinq dayandırıldı');
        }
    }
}


const monitor = new CryptoMonitor();
//monitor.start();




/* TASK - 6
Məqsəd: Kompleks məlumat strukturları və async işləmə Nə etməli:
İstifadəçi məlumatlarını alın Həmin istifadəçinin yazılarını alın Hər yazının şərhlərini sayın İstifadəçinin albomlarını və şəkillərini sayın Tam profil hesabatı yaradın
*/
class UserDashboard { 
    constructor(userId) {
        this.userId = userId; 
        this.baseUrl = 'https://jsonplaceholder.typicode.com';
    }

    async fetchUserData() {     // İstifadəçi məlumatlarını alın
        const melumat = await fetch(`${this.baseUrl}/users/${this.userId}`);
        if(!melumat.ok){
            throw new Error("Melumat alınmadı");
        }
        return melumat.json();
    }

    async fetchUserPosts() {    // İstifadəçi yazılarını alın
        const melumat = await fetch(`${this.baseUrl}/posts?userId=${this.userId}`);
        if (!melumat.ok){
            throw new Error("Yazılar alınmadı");
        }
        return melumat.json();
    }

    async fetchPostComments(postId) {       // Yazının şərhlərini alın
        const melumat = await fetch(`${this.baseUrl}/posts/${postId}/comments`);
        if (!melumat.ok){
            throw new Error("Yazının şərhləri alınmadı");
        }
        return melumat.json();
    }

    async fetchUserAlbums() {       // İstifadəçi albomlarını alın
        const melumat = await fetch(`${this.baseUrl}/users/${this.userId}/albums`);     
        if (!melumat.ok){
            throw new Error(`Albom alınmadı`);
        }
        return melumat.json();
    }

    async fetchAlbumPhotos(albumId) {       // Albom şəkillərini alın
        const melumat = await fetch(`${this.baseUrl}/albums/${albumId}/photos`);
        if (!melumat.ok){
            throw new Error(`Albom alınmadı`);
        }
        return melumat.json();
    }

    async generateReport() {
        try {
            console.log('📊 İstifadəçi profil hesabatı hazırlanır...\n');
        
            // Paralel sorğularla əsas məlumatları alın
            const [user, posts, albums] = await Promise.all([
                this.fetchUserData(),
                this.fetchUserPosts(),
                this.fetchUserAlbums()
            ]);
        
            console.log('👤 İstifadəçi məlumatları:');
            console.log(`Ad: ${user.name}`);
            console.log(`Email: ${user.email}`);
            console.log(`Şəhər: ${user.address.city}`);
            console.log(`Website: ${user.website}\n`);
        
            // Yazıların şərhlərini sayın
            let totalComments = 0;
            for (const post of posts) {
                const comments = await this.fetchPostComments(post.id);
                totalComments += comments.length;
            }
        
            // Albomların şəkillərini sayın
            let totalPhotos = 0;
            for (const album of albums) {
                const photos = await this.fetchAlbumPhotos(album.id);
                totalPhotos += photos.length;
            }
        
            console.log('📈 Statistika:');
            console.log(`Yazılar: ${posts.length}`);
            console.log(`Şərhlər: ${totalComments}`);
            console.log(`Albomlar: ${albums.length}`);
            console.log(`Şəkillər: ${totalPhotos}`);
            console.log(`Orta şərh/yazı: ${(totalComments/posts.length).toFixed(1)}`);
            console.log(`Orta şəkil/albom: ${(totalPhotos/albums.length).toFixed(1)}`);
        
        } catch (error) {
            console.error('Hesabat hazırlanarkən xəta:', error);
        }
    }
}

const dashboard = new UserDashboard(1);
//dashboard.generateReport();


/* TASK - 7
Müxtəlif ölkələrin məlumatlarını paralel alın
İstifadəçiyə 5 saniyə sonra sorğuları ləğv etmək imkanı verin
Ləğv edilən və tamamlanan sorğuları fərqləndirin
Nəticələri düzgün formatlayın
*/

class RequestManager {
    constructor() {
        this.activeRequests = new Map();
    }
    
    async fetchWithAbort(url, requestId, timeout = 10000) {
        // AbortController yaradın
        const controller = new AbortController();
        this.activeRequests.set(requestId, controller);
        
        try {
            // Timeout əlavə edin
            const timeoutId = setTimeout(() => {
                controller.abort();
            }, timeout);
            
            const response = await fetch(url, {
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }
            
            const data = await response.json();
            this.activeRequests.delete(requestId);
            
            return { success: true, data, requestId };
        } catch (error) {
            this.activeRequests.delete(requestId);
            
            if (error.name === 'AbortError') {
                return { success: false, error: 'Sorğu ləğv edildi', requestId };
            } else {
                return { success: false, error: error.message, requestId };
            }
        }
    }
    
    cancelRequest(requestId) {
        const controller = this.activeRequests.get(requestId);
        if (controller) {
            controller.abort();
            console.log(`⏹️ Sorğu ləğv edildi: ${requestId}`);
        }
    }
    
    cancelAllRequests() {
        for (const [requestId, controller] of this.activeRequests) {
            controller.abort();
        }
        this.activeRequests.clear();
        console.log('⏹️ Bütün sorğular ləğv edildi');
    }
    
    async fetchMultipleCountries() {
        const countries = ['azerbaijan', 'turkey', 'iran', 'russia', 'georgia'];
        
        console.log('🌍 Ölkə məlumatları yüklənir...');
        console.log('💡 5 saniyə sonra "q" düyməsini basaraq ləğv edə bilərsiniz\n');
        
        // Ləğv etmək üçün timer
        setTimeout(() => {
            console.log('\n⚠️ 5 saniyə keçdi, sorğuları ləğv etmək istəyirsinizsə "q" basın');
        }, 5000);
        
        // Bütün sorğuları göndərin
        const promises = countries.map((country, index) => 
            this.fetchWithAbort(
                `https://restcountries.com/v3.1/name/${country}`,
                `country-${index}`,
                8000
            )
        );
        
        try {
            const results = await Promise.allSettled(promises);
            
            console.log('\n📊 Nəticələr:');
            console.log('=============');
            
            results.forEach((result, index) => {
                const countryName = countries[index];
                
                if (result.status === 'fulfilled') {
                    const response = result.value;
                    if (response.success) {
                        const country = response.data[0];
                        console.log(`✅ ${countryName}: ${country.name.common} - ${country.capital?.[0] || 'N/A'}`);
                    } else {
                        console.log(`❌ ${countryName}: ${response.error}`);
                    }
                } else {
                    console.log(`❌ ${countryName}: ${result.reason}`);
                }
            });
            
        } catch (error) {
            console.error('Ümumi xəta:', error);
        }
    }
}

// İstifadə
const requestManager = new RequestManager();

// Klaviaturadan input dinləmək (Node.js mühitində)
if (typeof process !== 'undefined') {
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.on('data', (key) => {
        if (key.toString() === 'q') {
            requestManager.cancelAllRequests();
        }
    });
}

requestManager.fetchMultipleCountries();
