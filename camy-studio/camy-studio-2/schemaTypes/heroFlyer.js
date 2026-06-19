export const heroFlyer ={
    name: 'heroFlyer',
    title:'Hero Caroussel Flyers',
    type: 'document',
    fields:[
        {
        name: 'title',
        title: 'Internal Title',
        type:'string',
        descriprition: 'A name of the flyer (e.g., "summer promo" or "Childrens day"',
    
        },
        {
            name:'image',
            title: 'Flyer image',
            type: 'image',
            options:{
                hotdpot: true,

            },
        },
        {
            name:'startDate',
            title: 'End Date/ Expiration of the flyer',
            type:'datetime',
            description:'When should the flyer start being displayed and stop being displayed',

        },
    ],
}