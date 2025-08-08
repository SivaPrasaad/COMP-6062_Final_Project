const app = Vue.createApp({
    data(){
        return{
            user: {
                first_name:'',
                last_name:'',
                age: null,
                avatar:''
            },
            city: 'London',
            province: 'Ontario',
            country: 'Canada',
            weather: null,
            dictionaryword:'',
            phonetic: '',
            definition: '',
            word: '',
        };
    },
    computed: {
        fullname(){
            return this.user.first_name + ' ' + this.user.last_name;
        }
    },
    methods:{
        fetchUser: function() {
        fetch('https://comp6062.liamstewart.ca/random-user-data')
            .then(response=> response.json())
            .then(data =>{
            this.user.first_name = data.user_profile.first_name;
            this.user.last_name = data.user_profile.last_name;
            this.user.age = data.user_profile.age;
            this.user.avatar = data.user_profile.avatar_url;
            })
            .catch(error=>{
                console.error('Error fetching user:', error);
            });
        },
        fetchWeather(){
            fetch(`https://comp6062.liamstewart.ca/weather-data?city=${this.city}&province=${this.province}&country=${this.country}`)
                .then(response=>response.json())
                .then(data=>{
                    this.weather={
                        temperature: data.weather_data.temperature || 'N/A',
                        wind: data.weather_data.wind_speed || 'N/A',
                        description: data.weather_data.weather_description || 'No description available'
                    };
                })
                .catch(error=>{
                    console.error('Error fetching weather:', error);
                    this.weather = null;
                });
        },
        fetchDefinition(){
            fetch(`https://comp6062.liamstewart.ca/api/define?word=${this.dictionaryword}`)
                .then(response=>response.json())
                .then(data=>{
                    this.definition=data.definition || 'No definition found';
                    this.phonetic=data.phonetic || 'N/A';
                    this.word=data.word;
                })
                .catch(error=>{
                    console.error('Error fetching definition:',error);
                    this.definition = '';
                    this.phonetic = '';
                });
        }
    }
});
app.mount('#app');