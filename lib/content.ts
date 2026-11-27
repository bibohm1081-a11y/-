export type Item={id:string,title:string,category:string,description:string,kind:'video'|'short'|'article',image:string,videoId?:string,date?:string,duration?:string};
export const items:Item[]=[
{id:'suez',title:'قناة السويس هتروح لمين؟',category:'اقتصاد',description:'قراءة في الأسئلة المتعلقة بالأصول العامة ومستقبلها.',kind:'video',image:'/canal.svg'},
{id:'roads',title:'مين فصل الأمان؟',category:'مجتمع',description:'أسئلة حول سلامة الطرق وقيمة الإنسان.',kind:'video',image:'/roads.svg'},
{id:'gas',title:'الغاز والحدود لمين؟',category:'اقتصاد',description:'قراءة في الطاقة والاقتصاد.',kind:'video',image:'/gas.svg'},
{id:'human',title:'هو المصري بكام؟',category:'مجتمع',description:'الإنسان في قلب الحكاية.',kind:'short',image:'/roads.svg'},
{id:'pay',title:'ادفع يا مواطن',category:'اقتصاد',description:'سؤال عن تكاليف الحياة.',kind:'short',image:'/gas.svg'},
{id:'question',title:'سؤال يا حكومة',category:'سياسة',description:'مساحة للأسئلة العامة.',kind:'short',image:'/canal.svg'},
{id:'reading',title:'ما وراء الخبر',category:'رأي وتحليل',description:'مسودة تعريفية: يبدأ فهم الخبر بالسؤال عن مصادره وسياقه، والتمييز بين المعلومة والرأي.',kind:'article',image:'/gas.svg'}];
export const live:{status:'offline'|'upcoming'|'live',schedule:string,videoId?:string}={status:'offline',schedule:'يُعلن الموعد بعد تأكيده'};
