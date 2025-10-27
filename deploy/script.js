/**
 * Marsa Tourism App - Main JavaScript File
 * A comprehensive tourism and culture app for Oman
 * Features: Multi-language support, AI chatbot, modern UI with animations
 */

// Initialize Lucide Icons
lucide.createIcons();

// Tailwind Configuration with custom colors
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'marsa-primary': '#00474B', /* Deep Teal/Sapphire Blue */
                'marsa-secondary': '#D8C4A9', /* Warm Sand/Beige */
                'marsa-accent': '#B95D00', /* Burnt Orange/Frankincense Gold */
                'marsa-bg': '#F9F9F9',
                'marsa-dark': '#1A1A1A',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        }
    }
}

// --- Translation Data ---
const translations = {
    en: {
        // Global
        subtitle: "Where Every Journey Has Its Own Story",
        select_language_title: "Select Language",
        choose_language: "Choose your language",
        next_btn: "Explore Oman",
        explore_oman_btn: "Explore Oman",
        alert_ok_btn: "OK",

        // Auth
        auth_welcome: "Join Marsa",
        auth_signin: "Sign In",
        auth_signup: "Sign Up",
        ph_email: "Email Address",
        ph_password: "Password",
        auth_forgot_password: "Forgot Password?",
        ph_firstname: "First Name",
        ph_lastname: "Last Name",
        ph_phone: "Phone Number",
        ph_fullname: "Full Name",
        ph_create_password: "Create Password",
        auth_continue_google: "Continue with Google",
        auth_skip: "Skip",

        // Navigation
        nav_home: "Home",
        nav_plan: "Plan",
        nav_culture: "Culture",
        nav_connect: "Connect",
        nav_profile: "Profile",

        // Home
        search_placeholder: "Search destinations, activities, or culture...",
        filter_destination: "Destination",
        filter_activity: "Activity Type",
        filter_category: "Category",
        filter_price: "Price Range",
        filter_date: "Date",
        clear_filters: "Clear All",
        cancel: "Cancel",
        apply_filters: "Apply Filters",
        no_results: "No results found. Try adjusting your filters.",
        location_permission_title: "Enable Location Access",
        location_permission_description: "Allow Marsa to access your location to find nearby attractions, restaurants, and activities for a personalized experience.",
        location_benefit1_title: "Discover Nearby Places",
        location_benefit1_desc: "Find attractions, restaurants, and activities within walking distance",
        location_benefit2_title: "Get Directions",
        location_benefit2_desc: "Receive turn-by-turn directions to your chosen destinations",
        location_benefit3_title: "Real-time Updates",
        location_benefit3_desc: "Get live information about wait times and availability",
        location_deny: "Not Now",
        location_allow: "Allow Location",
        location_privacy: "Your location data is only used to provide personalized recommendations and is never shared with third parties.",
        back_to_home: "Back to Home",
        geological_trips_title: "Geological Trips in Oman",
        view_details: "View Details",
        wadi_muaydin_title: "Wadi Muaydin",
        wadi_muaydin_desc: "A stunning wadi with dramatic rock formations and crystal-clear pools, perfect for geological exploration.",
        jabal_akhdar_title: "Jabal Akhdar",
        jabal_akhdar_desc: "The Green Mountain, known for its unique geological formations and ancient terraced agriculture.",
        wadi_abyad_title: "Wadi Al Abyad",
        wadi_abyad_desc: "The White Wadi, famous for its limestone formations and unique geological features.",
        jabal_shams_title: "Jabal Shams",
        jabal_shams_desc: "Oman's highest peak, offering breathtaking geological formations and panoramic views.",
        hoota_cave_title: "Al Hoota Cave",
        hoota_cave_desc: "A magnificent limestone cave system with stunning stalactites and stalagmites formations.",
        wadi_bani_khalid_title: "Wadi Bani Khalid",
        wadi_bani_khalid_desc: "A beautiful wadi with natural pools and unique rock formations, perfect for geological study.",
        wadi_muaydin_category: "Geological Formation",
        jabal_akhdar_category: "Mountain Range",
        wadi_abyad_category: "Limestone Formation",
        jabal_shams_category: "Highest Peak",
        hoota_cave_category: "Cave System",
        wadi_bani_khalid_category: "Natural Pools",
        explore_more_btn: "Explore More",
        distance_from_city: "Distance from nearest city",
        travel_time: "Travel time",
        difficulty_level: "Difficulty level",
        best_time: "Best time to visit",
        close: "Close",
        get_directions: "Get Directions",
        vr_map_bar: "Explore Oman in 3D VR",
        vr_map_title: "Oman 3D Virtual Tour",
        vr_map_scale: "Scale",
        vr_map_zoom: "Zoom",
        vr_get_directions: "Get Directions",
        vr_view_photos: "View Photos",
        major_roads: "Major Roads",
        vegetation: "Vegetation",
        urban_areas: "Urban Areas",
        oman_label: "Oman",
        uae_label: "UAE",
        fanja_ar: "فنجاء",
        samail_ar: "سمائل",
        qurayyat_ar: "قريات",
        qalhat_ar: "قلهات",
        
        // City Names - Arabic
        muscat_ar: "مسقط",
        salalah_ar: "صلالة",
        nizwa_ar: "نزوى",
        sohar_ar: "صحار",
        sur_ar: "صور",
        dubai_ar: "دبي",
        al_ain_ar: "العين",
        al_duqm_ar: "الدقم",
        thumrait_ar: "تمريت",
        al_mazyunah_ar: "المزيونة",
        dalkut_ar: "ضلكوت",
        jaalan_ar: "جعلان بني بو علي",
        al_seeb_ar: "السيب",
        taqah_ar: "ولاية طاقة",
        
        // City Names - English
        muscat_en: "Muscat",
        salalah_en: "Salalah",
        nizwa_en: "Nizwa",
        sohar_en: "Sohar",
        sur_en: "Sur",
        dubai_en: "Dubai",
        al_ain_en: "Al Ain",
        al_duqm_en: "Al Duqm",
        thumrait_en: "Thumrait",
        al_mazyunah_en: "Al Mazyunah",
        dalkut_en: "Dalkut",
        jaalan_en: "Jaalan Bani Bu Ali",
        al_seeb_en: "Al Seeb",
        taqah_en: "Wilayat Taqah",
        ibri_en: "Ibri",
        rustaq_en: "Rustaq",
        suggested_title: "Suggested for You",
        nizwa_fort_title: "Nizwa Fort",
        nizwa_fort_category: "History & Architecture",
        wadi_shab_title: "Wadi Shab",
        wadi_shab_category: "Adventure & Nature",
        rohm_title: "ROHM",
        rohm_category: "Culture & Events",
        salalah_title: "Salalah",
        salalah_category: "Coastal & Nature",
        matrah_title: "Matrah",
        matrah_category: "Souq & Culture",
        explore_btn: "Explore",
        geological_wonders_title: "Geological Tourism",
        geological_wonders_subtitle: "Uncover the secrets of Oman's ancient landforms.",
        explore_geology_btn: "Geology of Oman",
        featured_routes_title: "Exclusive Events",
        event1_title: "Salalah Khareef Season",
        event1_date: "21/6 to 15/8 - Salalah",
        event2_title: "Desert Adventure Night",
        event2_date: "March 22 - Wahiba Sands",

        // Chatbot
        chatbot_title: "Ask Marsa AI",
        chatbot_welcome_msg: "Hello! I am Marsa AI. I can help you plan your trip, find cultural facts, or recommend places in Oman. How can I assist you today?",
        chatbot_thinking: "... Thinking ...",
        ph_chat_input: "Type your question...",
        chatbot_error: "Sorry, I ran into an issue finding that information.",
        chatbot_error_retry: "I'm having trouble connecting right now. Please try again later.",

        // Plan Page
        plan_title: "Plan Your Trip",
        plan_subtitle: "How would you like to plan your trip?",
        plan_card_title: "Plan your way with Marsa...",
        plan_card_description: "Build a trip with your saved places or use AI to get custom recommendations, collaborate with friends, and organize your trip ideas.",
        manual_planning_title: "Plan it Yourself",
        manual_planning_desc: "Choose destinations, duration, activities, and create your perfect itinerary manually.",
        ai_planning_title: "Use AI Planning",
        ai_planning_desc: "Get personalized recommendations and automatically generated itineraries based on your preferences.",
        feature_optimization: "Route Optimization",
        feature_collaboration: "Collaborative Planning",
        feature_scheduling: "Smart Scheduling",
        featured_label: "Featured:",
        plan_feature1: "⭐ Route Optimization",
        plan_feature2: "📅 Collaborative Planning",
        
        // AI Travel Planner Page
        back_to_plan: "Back to Plan",
        ai_planner_title: "AI Travel Planner",
        ai_planner_question: "Where do you want to go?",
        ai_planner_subtitle: "Discover amazing destinations in Oman and let AI help you plan your perfect trip",
        ai_planner_search_placeholder: "Search",
        continue_planning: "Continue Planning",
        powered_by_ai: "Powered by AI",
        ai_planner_info: "To learn why you're shown these options, click here.",
        click_here: "click here",
        sur_title: "Sur",
        sur_location: "Eastern Region, Oman",
        musandam_title: "Musandam",
        musandam_location: "Musandam Governorate, Oman",
        wahiba_sands_title: "Wahiba Sands",
        wahiba_sands_location: "Eastern Region, Oman",
        ras_al_jinz_title: "Ras Al Jinz",
        ras_al_jinz_location: "Eastern Region, Oman",
        wadi_shab_location: "Eastern Region, Oman",
        jabal_akhdar_location: "Al Hajar Mountains, Oman",
        nizwa_location: "Ad Dakhiliyah, Oman",
        
        // Trip Dates Page
        back_to_destinations: "Back to Destinations",
        trip_dates_title: "Trip Dates",
        trip_dates_heading: "Your trip to Selected Destination",
        trip_dates_subtitle: "Choose your travel dates",
        arrival_date_label: "Arrival Date",
        departure_date_label: "Departure Date",
        trip_duration: "You will stay for X days",
        continue_btn: "Continue",
        trip_dates_info: "You can always modify your dates later in the planning process.",
        
        // Travel Companions Page
        back_to_dates: "Back to Dates",
        travel_companions_title: "Travel Companions",
        travel_companions_heading: "Who are you traveling with?",
        travel_companions_subtitle: "This helps us personalize your travel recommendations",
        alone_title: "Traveling Alone",
        alone_desc: "Solo adventure and self-discovery",
        friend_title: "With a Friend",
        friend_desc: "Fun adventures with your bestie",
        partner_title: "With a Partner",
        partner_desc: "Romantic getaway together",
        family_title: "With Family",
        family_desc: "Memorable family moments",
        children_question: "Are you traveling with children?",
        yes_option: "Yes",
        no_option: "No",
        
        // Travel Preferences Page
        back_to_companions: "Back to Companions",
        travel_preferences_title: "Travel Preferences",
        travel_preferences_heading: "How do you want to spend your time?",
        travel_preferences_subtitle: "Select your preferred activities to personalize your trip",
        selection_count: "activities selected",
        generate_plan_btn: "Generate My Plan",
        
        // Trip Loading Page
        loading_title: "We're building your personalized trip...",
        loading_subtitle: "Creating the perfect itinerary just for you",
        
        // Trip Confirmation Page
        confirmation_title: "Your personalized trip has been sent!",
        confirmation_subtitle: "Check your inbox or messages to explore your custom travel plan.",
        view_trip_btn: "View My Trip",
        back_to_home_btn: "Back to Home",

        // Culture Page
        culture_title: "Culture Identity Hub",
        culture_description: "Dive deep into Omani history, language, cuisine, and etiquette with the Digital Heritage Museum.",
        culture_feature1: "🕌 360° Fort Tours",
        culture_feature2: "🗣️ Basic Arabic Phrases",

        // Connect Page
        connect_title: "Connect & Community",
        connect_description: "Find fellow travelers, share experiences, and organize meet-ups. This is your social travel hub.",
        connect_feature1: "👥 Traveler Meet-ups",
        connect_feature2: "✍️ Verified Reviews",

        // Profile Page
        profile_title: "My Profile",
        profile_details_title: "Personal Details",
        profile_username: "Username",
        profile_country: "Country",
        profile_edit_info: "Edit Info",
        profile_preferences_title: "Preferences",
        profile_language: "Language",
        profile_language_value: "English (Change)",
        profile_notifications: "Notifications",
        profile_my_bookings: "My Bookings",
        profile_my_favorites: "My Favorites",
        profile_upcoming_label: "Upcoming (1)",
        booking1_title: "Dolphin Watching Tour",
        booking1_date: "Muscat, Oct 15th",
        profile_previous_label: "Previous (2)",
        booking2_title: "Nizwa Fort Guided Visit",
        booking2_date: "Completed: Aug 20th",
        profile_future_destinations_label: "Future Destinations (3)",
        fav1: "Jebel Shams Hike",
        fav2: "The Sultan Qaboos Grand Mosque",
        fav3: "Al Khalouf Beach Camp",
        profile_signout: "Sign Out",
        
        // Community Page
        app_name: "Marsa",
        app_name_arabic: "مرسى",
        user1_name: "Ahmed Al Rawahi",
        user1_title: "Omani Explorer | أحمد الرواحي",
        user2_name: "Fatima Al Shanfari", 
        user2_title: "Omani Chef | فاطمة الشنفري",
        user3_name: "Salem Al Hinai",
        user3_title: "Nature Photographer | سالم الهنائي",
        time_2hours: "2 hours ago",
        time_4hours: "4 hours ago", 
        time_6hours: "6 hours ago",
        post1_caption: "Amazing trip to Wadi Shab today! The crystal blue waters and natural caves make this place truly magical. 🌊✨\n\nرحلة رائعة إلى وادي شاب اليوم! المياه الزرقاء الصافية والكهوف الطبيعية تجعل هذا المكان سحراً حقيقياً.",
        post2_caption: "Preparing traditional Mandi at home today! The aroma of Omani spices fills the house. 🍛🌶️\n\nإعداد المندي التقليدي في المنزل اليوم! رائحة التوابل العمانية تملأ البيت.",
        post3_caption: "Sunrise from Jabal Akhdar - an unforgettable view! 🌅⛰️\n\nشروق الشمس من جبل الأخضر - منظر لا يُنسى!",
        share: "Share",
        nav_home: "Home",
        nav_likes: "Likes", 
        nav_community: "Community",
        nav_profile: "Profile"
    },
    ar: {
        // Global
        subtitle: "حيث لكل رحلة قصتها الخاصة",
        select_language_title: "اختر اللغة",
        choose_language: "اختر لغتك",
        next_btn: "التالي",
        explore_oman_btn: "استكشف عُمان",
        alert_ok_btn: "موافق",

        // Auth
        auth_welcome: "انضم إلى مرسى",
        auth_signin: "تسجيل الدخول",
        auth_signup: "إنشاء حساب",
        ph_email: "البريد الإلكتروني",
        ph_password: "كلمة المرور",
        auth_forgot_password: "هل نسيت كلمة المرور؟",
        ph_firstname: "الاسم الأول",
        ph_lastname: "اسم العائلة",
        ph_phone: "رقم الهاتف",
        ph_fullname: "الاسم بالكامل",
        ph_create_password: "إنشاء كلمة مرور",
        auth_continue_google: "المتابعة باستخدام جوجل",
        auth_skip: "تخطي",
        
        // Navigation
        nav_home: "الرئيسية",
        nav_plan: "تخطيط",
        nav_culture: "ثقافة",
        nav_connect: "تواصل",
        nav_profile: "حسابي",

        // Home
        search_placeholder: "ابحث عن وجهات، أنشطة، أو ثقافة...",
        filter_destination: "الوجهة",
        filter_activity: "نوع النشاط",
        filter_category: "الفئة",
        filter_price: "نطاق السعر",
        filter_date: "التاريخ",
        clear_filters: "مسح الكل",
        cancel: "إلغاء",
        apply_filters: "تطبيق المرشحات",
        no_results: "لم يتم العثور على نتائج. جرب تعديل المرشحات.",
        location_permission_title: "تفعيل الوصول للموقع",
        location_permission_description: "اسمح لمرسى بالوصول إلى موقعك للعثور على المعالم السياحية والمطاعم والأنشطة القريبة لتجربة شخصية.",
        location_benefit1_title: "اكتشف الأماكن القريبة",
        location_benefit1_desc: "اعثر على المعالم السياحية والمطاعم والأنشطة على مسافة قريبة",
        location_benefit2_title: "احصل على الاتجاهات",
        location_benefit2_desc: "احصل على إرشادات مفصلة للوصول إلى وجهاتك المختارة",
        location_benefit3_title: "التحديثات الفورية",
        location_benefit3_desc: "احصل على معلومات مباشرة عن أوقات الانتظار والتوفر",
        location_deny: "ليس الآن",
        location_allow: "السماح بالموقع",
        location_privacy: "بيانات موقعك تُستخدم فقط لتقديم توصيات شخصية ولا يتم مشاركتها مع أطراف ثالثة.",
        back_to_home: "العودة للرئيسية",
        geological_trips_title: "رحلات جيولوجية في عُمان",
        view_details: "عرض التفاصيل",
        wadi_muaydin_title: "وادي معيدن",
        wadi_muaydin_desc: "وادي مذهل بتكوينات صخرية دراماتيكية وبرك صافية، مثالي للاستكشاف الجيولوجي.",
        jabal_akhdar_title: "جبل الأخضر",
        jabal_akhdar_desc: "الجبل الأخضر، معروف بتكويناته الجيولوجية الفريدة والزراعة المدرجة القديمة.",
        wadi_abyad_title: "وادي الأبيض",
        wadi_abyad_desc: "الوادي الأبيض، مشهور بتكويناته الحجر الجيري والميزات الجيولوجية الفريدة.",
        jabal_shams_title: "جبل شمس",
        jabal_shams_desc: "أعلى قمة في عُمان، تقدم تكوينات جيولوجية خلابة ومناظر بانورامية.",
        hoota_cave_title: "كهف الهوتة",
        hoota_cave_desc: "نظام كهف حجر جيري رائع مع تكوينات صواعد ونوازل مذهلة.",
        wadi_bani_khalid_title: "وادي بني خالد",
        wadi_bani_khalid_desc: "وادي جميل مع برك طبيعية وتكوينات صخرية فريدة، مثالي للدراسة الجيولوجية.",
        wadi_muaydin_category: "تكوين جيولوجي",
        jabal_akhdar_category: "سلسلة جبلية",
        wadi_abyad_category: "تكوين حجر جيري",
        jabal_shams_category: "أعلى قمة",
        hoota_cave_category: "نظام كهوف",
        wadi_bani_khalid_category: "برك طبيعية",
        explore_more_btn: "استكشف المزيد",
        distance_from_city: "المسافة من أقرب مدينة",
        travel_time: "وقت السفر",
        difficulty_level: "مستوى الصعوبة",
        best_time: "أفضل وقت للزيارة",
        close: "إغلاق",
        get_directions: "احصل على الاتجاهات",
        vr_map_bar: "استكشف عُمان في الواقع الافتراضي ثلاثي الأبعاد",
        vr_map_title: "جولة افتراضية ثلاثية الأبعاد لعُمان",
        vr_map_scale: "المقياس",
        vr_map_zoom: "التكبير",
        vr_get_directions: "احصل على الاتجاهات",
        vr_view_photos: "عرض الصور",
        major_roads: "الطرق الرئيسية",
        vegetation: "الغطاء النباتي",
        urban_areas: "المناطق الحضرية",
        oman_label: "عُمان",
        uae_label: "الإمارات",
        fanja_ar: "فنجاء",
        samail_ar: "سمائل",
        qurayyat_ar: "قريات",
        qalhat_ar: "قلهات",
        
        // City Names - Arabic
        muscat_ar: "مسقط",
        salalah_ar: "صلالة",
        nizwa_ar: "نزوى",
        sohar_ar: "صحار",
        sur_ar: "صور",
        dubai_ar: "دبي",
        al_ain_ar: "العين",
        al_duqm_ar: "الدقم",
        thumrait_ar: "تمريت",
        al_mazyunah_ar: "المزيونة",
        dalkut_ar: "ضلكوت",
        jaalan_ar: "جعلان بني بو علي",
        al_seeb_ar: "السيب",
        taqah_ar: "ولاية طاقة",
        
        // City Names - English
        muscat_en: "Muscat",
        salalah_en: "Salalah",
        nizwa_en: "Nizwa",
        sohar_en: "Sohar",
        sur_en: "Sur",
        dubai_en: "Dubai",
        al_ain_en: "Al Ain",
        al_duqm_en: "Al Duqm",
        thumrait_en: "Thumrait",
        al_mazyunah_en: "Al Mazyunah",
        dalkut_en: "Dalkut",
        jaalan_en: "Jaalan Bani Bu Ali",
        al_seeb_en: "Al Seeb",
        taqah_en: "Wilayat Taqah",
        ibri_en: "Ibri",
        rustaq_en: "Rustaq",
        suggested_title: "مقترحات لك",
        nizwa_fort_title: "قلعة نزوى",
        nizwa_fort_category: "تاريخ وعمارة",
        wadi_shab_title: "وادي شاب",
        wadi_shab_category: "مغامرة وطبيعة",
        rohm_title: "دار الأوبرا السلطانية",
        rohm_category: "ثقافة وفعاليات",
        salalah_title: "صلالة",
        salalah_category: "ساحلي وطبيعة",
        matrah_title: "مطرح",
        matrah_category: "سوق وثقافة",
        explore_btn: "استكشف",
        etiquette_guide_title: "دليل الإتيكيت العماني",
        etiquette_guide_subtitle: "نصائح سريعة حول التحية والعادات لزيارة محترمة.",
        view_guide_btn: "عرض الدليل الكامل",
        featured_routes_title: "أحداث حصرية",
        event1_title: "موسم الخريف في صلالة",
        event1_date: "21/6 إلى 15/8 - صلالة",
        event2_title: "ليلة المغامرة الصحراوية",
        event2_date: "22 مارس - رمال وهيبة",

        // Chatbot
        chatbot_title: "اسأل مرسى AI",
        chatbot_welcome_msg: "أهلاً! أنا مرسى، مرشدك الخبير في الثقافة والسياحة العمانية. يمكنني مساعدتك في تخطيط رحلتك، العثور على حقائق ثقافية، أو التوصية بأماكن في عمان. كيف يمكنني مساعدتك اليوم؟",
        chatbot_thinking: "... جاري التفكير ...",
        ph_chat_input: "اكتب سؤالك...",
        chatbot_error: "عذراً، واجهت مشكلة في العثور على هذه المعلومة.",
        chatbot_error_retry: "أواجه مشكلة في الاتصال الآن. يرجى المحاولة لاحقاً.",

        // Plan Page
        plan_title: "خطط لرحلتك",
        plan_description: "هذا هو المكان الذي سيتواجد فيه مُنشئ مسارات الرحلات والمسارات الجاهزة. استخدم هذا القسم لتحديد مغامرتك العمانية يوماً بيوم.",
        featured_label: ":المميز",
        plan_feature1: "⭐ تحسين المسار",
        plan_feature2: "📅 تخطيط تعاوني",
        plan_subtitle: "كيف تريد التخطيط لرحلتك؟",
        plan_card_title: "خطط طريقك مع مرسى...",
        plan_card_description: "أنشئ رحلة مع الأماكن المحفوظة أو استخدم الذكاء الاصطناعي للحصول على توصيات مخصصة والتعاون مع الأصدقاء وتنظيم أفكار رحلتك.",
        manual_planning_title: "خططها بنفسك",
        manual_planning_desc: "اختر الوجهات والمدة والأنشطة وأنشئ خط سيرك المثالي يدوياً.",
        ai_planning_title: "استخدم التخطيط بالذكاء الاصطناعي",
        ai_planning_desc: "احصل على توصيات مخصصة وخطوط سير مُولدة تلقائياً بناءً على تفضيلاتك.",
        feature_optimization: "تحسين المسار",
        feature_collaboration: "التخطيط التعاوني",
        feature_scheduling: "الجدولة الذكية",
        
        // AI Travel Planner Page
        back_to_plan: "العودة إلى التخطيط",
        ai_planner_title: "مخطط السفر بالذكاء الاصطناعي",
        ai_planner_question: "إلى أين تريد الذهاب؟",
        ai_planner_subtitle: "اكتشف الوجهات المذهلة في عُمان ودع الذكاء الاصطناعي يساعدك في التخطيط لرحلتك المثالية",
        ai_planner_search_placeholder: "بحث",
        continue_planning: "متابعة التخطيط",
        powered_by_ai: "مدعوم بالذكاء الاصطناعي",
        ai_planner_info: "لمعرفة سبب عرض هذه الخيارات، انقر هنا.",
        click_here: "انقر هنا",
        sur_title: "صور",
        sur_location: "المنطقة الشرقية، عُمان",
        musandam_title: "مسندم",
        musandam_location: "محافظة مسندم، عُمان",
        wahiba_sands_title: "رمال وهيبة",
        wahiba_sands_location: "المنطقة الشرقية، عُمان",
        ras_al_jinz_title: "رأس الجنز",
        ras_al_jinz_location: "المنطقة الشرقية، عُمان",
        wadi_shab_location: "المنطقة الشرقية، عُمان",
        jabal_akhdar_location: "جبال الحجر، عُمان",
        nizwa_location: "الداخلية، عُمان",
        
        // Trip Dates Page
        back_to_destinations: "العودة إلى الوجهات",
        trip_dates_title: "تواريخ الرحلة",
        trip_dates_heading: "رحلتك إلى الوجهة المحددة",
        trip_dates_subtitle: "اختر تواريخ سفرك",
        arrival_date_label: "تاريخ الوصول",
        departure_date_label: "تاريخ المغادرة",
        trip_duration: "ستقيم لمدة X أيام",
        continue_btn: "متابعة",
        trip_dates_info: "يمكنك دائماً تعديل تواريخك لاحقاً في عملية التخطيط.",
        
        // Travel Companions Page
        back_to_dates: "العودة إلى التواريخ",
        travel_companions_title: "رفقاء السفر",
        travel_companions_heading: "من تسافر معه؟",
        travel_companions_subtitle: "هذا يساعدنا في تخصيص توصيات السفر لك",
        alone_title: "السفر بمفردك",
        alone_desc: "مغامرة فردية واكتشاف الذات",
        friend_title: "مع صديق",
        friend_desc: "مغامرات ممتعة مع أفضل صديق",
        partner_title: "مع شريك",
        partner_desc: "رحلة رومانسية معاً",
        family_title: "مع العائلة",
        family_desc: "لحظات عائلية لا تُنسى",
        children_question: "هل تسافر مع أطفال؟",
        yes_option: "نعم",
        no_option: "لا",
        
        // Travel Preferences Page
        back_to_companions: "العودة إلى الرفقاء",
        travel_preferences_title: "تفضيلات السفر",
        travel_preferences_heading: "كيف تريد قضاء وقتك؟",
        travel_preferences_subtitle: "اختر أنشطتك المفضلة لتخصيص رحلتك",
        selection_count: "أنشطة محددة",
        generate_plan_btn: "إنشاء خطتي",
        
        // Trip Loading Page
        loading_title: "نحن نبني رحلتك المخصصة...",
        loading_subtitle: "إنشاء خط السير المثالي لك",
        
        // Trip Confirmation Page
        confirmation_title: "تم إرسال رحلتك المخصصة!",
        confirmation_subtitle: "تحقق من صندوق الوارد أو الرسائل لاستكشاف خط سير رحلتك المخصص.",
        view_trip_btn: "عرض رحلتي",
        back_to_home_btn: "العودة إلى الرئيسية",

        // Culture Page
        culture_title: "مركز الهوية الثقافية",
        culture_description: "تعمق في تاريخ عمان ولغتها ومأكولاتها وآدابها مع متحف التراث الرقمي.",
        culture_feature1: "🕌 جولات افتراضية للقلعة 360 درجة",
        culture_feature2: "🗣️ عبارات عربية أساسية",

        // Connect Page
        connect_title: "تواصل ومجتمع",
        connect_description: "اعثر على مسافرين آخرين، شارك التجارب، ونظم اللقاءات. هذا هو مركزك الاجتماعي للسفر.",
        connect_feature1: "👥 لقاءات المسافرين",
        connect_feature2: "✍️ مراجعات موثقة",

        // Profile Page
        profile_title: "حسابي الشخصي",
        profile_details_title: "التفاصيل الشخصية",
        profile_username: "اسم المستخدم",
        profile_country: "البلد",
        profile_edit_info: "تعديل المعلومات",
        profile_preferences_title: "التفضيلات",
        profile_language: "اللغة",
        profile_language_value: "العربية (تغيير)",
        profile_notifications: "الإشعارات",
        profile_my_bookings: "حجوزاتي",
        profile_my_favorites: "مفضلاتي",
        profile_upcoming_label: "القادمة (1)",
        booking1_title: "جولة مشاهدة الدلافين",
        booking1_date: "مسقط، 15 أكتوبر",
        profile_previous_label: "السابقة (2)",
        booking2_title: "زيارة موجهة لقلعة نزوى",
        booking2_date: "اكتملت: 20 أغسطس",
        profile_future_destinations_label: "وجهات مستقبلية (3)",
        fav1: "مغامرة جبل شمس",
        fav2: "جامع السلطان قابوس الأكبر",
        fav3: "مخيم شاطئ اللخلوف",
        profile_signout: "تسجيل الخروج",
        
        // Community Page
        app_name: "مرسى",
        app_name_arabic: "مرسى",
        user1_name: "أحمد الرواحي",
        user1_title: "مستكشف عماني | Ahmed Al Rawahi",
        user2_name: "فاطمة الشنفري", 
        user2_title: "شيف عمانية | Fatima Al Shanfari",
        user3_name: "سالم الهنائي",
        user3_title: "مصور طبيعة | Salem Al Hinai",
        time_2hours: "منذ ساعتين",
        time_4hours: "منذ 4 ساعات", 
        time_6hours: "منذ 6 ساعات",
        post1_caption: "رحلة رائعة إلى وادي شاب اليوم! المياه الزرقاء الصافية والكهوف الطبيعية تجعل هذا المكان سحراً حقيقياً. \n\nAmazing trip to Wadi Shab today! The crystal blue waters and natural caves make this place truly magical. 🌊✨",
        post2_caption: "إعداد المندي التقليدي في المنزل اليوم! رائحة التوابل العمانية تملأ البيت. \n\nPreparing traditional Mandi at home today! The aroma of Omani spices fills the house. 🍛🌶️",
        post3_caption: "شروق الشمس من جبل الأخضر - منظر لا يُنسى! \n\nSunrise from Jabal Akhdar - an unforgettable view! 🌅⛰️",
        share: "مشاركة",
        nav_home: "المجلس",
        nav_likes: "الإعجاب", 
        nav_community: "المجتمع",
        nav_profile: "الملف الشخصي"
    },
    fr: {
        // Global
        subtitle: "Où Chaque Voyage A Sa Propre Histoire",
        select_language_title: "Sélectionner la Langue",
        choose_language: "Choisissez votre langue",
        next_btn: "Suivant",
        explore_oman_btn: "Explorer Oman",
        alert_ok_btn: "OK",

        // Auth
        auth_welcome: "Rejoindre Marsa",
        auth_signin: "Se Connecter",
        auth_signup: "S'inscrire",
        ph_email: "Adresse E-mail",
        ph_password: "Mot de Passe",
        auth_forgot_password: "Mot de passe oublié?",
        ph_firstname: "Prénom",
        ph_lastname: "Nom de Famille",
        ph_phone: "Numéro de Téléphone",
        ph_fullname: "Nom Complet",
        ph_create_password: "Créer un Mot de Passe",
        auth_continue_google: "Continuer avec Google",
        auth_skip: "Passer",

        // Navigation
        nav_home: "Accueil",
        nav_plan: "Planifier",
        nav_culture: "Culture",
        nav_connect: "Communauté",
        nav_profile: "Profil",

        // Home
        search_placeholder: "Rechercher des destinations, activités ou culture...",
        filter_destination: "Destination",
        filter_activity: "Type d'Activité",
        filter_category: "Catégorie",
        filter_price: "Gamme de Prix",
        filter_date: "Date",
        clear_filters: "Tout Effacer",
        cancel: "Annuler",
        apply_filters: "Appliquer les Filtres",
        no_results: "Aucun résultat trouvé. Essayez d'ajuster vos filtres.",
        location_permission_title: "Activer l'Accès à la Localisation",
        location_permission_description: "Autorisez Marsa à accéder à votre localisation pour trouver des attractions, restaurants et activités à proximité pour une expérience personnalisée.",
        location_benefit1_title: "Découvrir les Lieux à Proximité",
        location_benefit1_desc: "Trouvez des attractions, restaurants et activités à distance de marche",
        location_benefit2_title: "Obtenir des Itinéraires",
        location_benefit2_desc: "Recevez des directions étape par étape vers vos destinations choisies",
        location_benefit3_title: "Mises à Jour en Temps Réel",
        location_benefit3_desc: "Obtenez des informations en direct sur les temps d'attente et la disponibilité",
        location_deny: "Pas Maintenant",
        location_allow: "Autoriser la Localisation",
        location_privacy: "Vos données de localisation ne sont utilisées que pour fournir des recommandations personnalisées et ne sont jamais partagées avec des tiers.",
        back_to_home: "Retour à l'Accueil",
        geological_trips_title: "Voyages Géologiques en Oman",
        view_details: "Voir les Détails",
        wadi_muaydin_title: "Wadi Muaydin",
        wadi_muaydin_desc: "Un wadi magnifique avec des formations rocheuses dramatiques et des bassins cristallins, parfait pour l'exploration géologique.",
        jabal_akhdar_title: "Jabal Akhdar",
        jabal_akhdar_desc: "La Montagne Verte, connue pour ses formations géologiques uniques et son agriculture en terrasses ancienne.",
        wadi_abyad_title: "Wadi Al Abyad",
        wadi_abyad_desc: "Le Wadi Blanc, célèbre pour ses formations calcaires et ses caractéristiques géologiques uniques.",
        jabal_shams_title: "Jabal Shams",
        jabal_shams_desc: "Le plus haut sommet d'Oman, offrant des formations géologiques époustouflantes et des vues panoramiques.",
        hoota_cave_title: "Grotte Al Hoota",
        hoota_cave_desc: "Un magnifique système de grottes calcaires avec des formations de stalactites et stalagmites étonnantes.",
        wadi_bani_khalid_title: "Wadi Bani Khalid",
        wadi_bani_khalid_desc: "Un beau wadi avec des bassins naturels et des formations rocheuses uniques, parfait pour l'étude géologique.",
        wadi_muaydin_category: "Formation Géologique",
        jabal_akhdar_category: "Chaîne de Montagnes",
        wadi_abyad_category: "Formation Calcaire",
        jabal_shams_category: "Plus Haut Sommet",
        hoota_cave_category: "Système de Grottes",
        wadi_bani_khalid_category: "Bassins Naturels",
        explore_more_btn: "Explorer Plus",
        distance_from_city: "Distance de la ville la plus proche",
        travel_time: "Temps de voyage",
        difficulty_level: "Niveau de difficulté",
        best_time: "Meilleur moment pour visiter",
        close: "Fermer",
        get_directions: "Obtenir les directions",
        vr_map_bar: "Explorez Oman en réalité virtuelle 3D",
        vr_map_title: "Visite virtuelle 3D d'Oman",
        vr_map_scale: "Échelle",
        vr_map_zoom: "Zoom",
        vr_get_directions: "Obtenir les directions",
        vr_view_photos: "Voir les photos",
        suggested_title: "Suggéré pour Vous",
        nizwa_fort_title: "Fort de Nizwa",
        nizwa_fort_category: "Histoire & Architecture",
        wadi_shab_title: "Wadi Shab",
        wadi_shab_category: "Aventure & Nature",
        rohm_title: "ROHM",
        rohm_category: "Culture & Événements",
        explore_btn: "Explorer",
        etiquette_guide_title: "Guide de l'Étiquette Omanaise",
        etiquette_guide_subtitle: "Conseils rapides sur les salutations et les coutumes traditionnelles.",
        view_guide_btn: "Voir le Guide Complet",
        featured_routes_title: "Événements Exclusifs",
        event1_title: "Saison Khareef de Salalah",
        event1_date: "21/6 au 15/8 - Salalah",
        event2_title: "Nuit d'Aventure Désertique",
        event2_date: "22 Mars - Dunes de Wahiba",

        // Chatbot
        chatbot_title: "Demander à Marsa AI",
        chatbot_welcome_msg: "Bonjour ! Je suis Marsa AI. Je peux vous aider à planifier votre voyage, trouver des faits culturels ou recommander des lieux à Oman. Comment puis-je vous aider aujourd'hui ?",
        chatbot_thinking: "... Réflexion ...",
        ph_chat_input: "Tapez votre question...",
        chatbot_error: "Désolé, j'ai rencontré un problème pour trouver cette information.",
        chatbot_error_retry: "J'ai des difficultés de connexion en ce moment. Veuillez réessayer plus tard.",

        // Plan Page
        plan_title: "Planifiez Votre Voyage",
        plan_description: "C'est là que résideront le Constructeur d'Itinéraires et les Routes Prêtes. Utilisez cette section pour cartographier votre aventure omanaise jour après jour.",
        featured_label: "En Vedette :",
        plan_feature1: "⭐ Optimisation d'itinéraire",
        plan_feature2: "📅 Planification collaborative",
        plan_subtitle: "Comment souhaitez-vous planifier votre voyage ?",
        plan_card_title: "Planifiez votre chemin avec Marsa...",
        plan_card_description: "Créez un voyage avec vos lieux sauvegardés ou utilisez l'IA pour obtenir des recommandations personnalisées, collaborer avec des amis et organiser vos idées de voyage.",
        manual_planning_title: "Planifiez vous-même",
        manual_planning_desc: "Choisissez les destinations, la durée, les activités et créez votre itinéraire parfait manuellement.",
        ai_planning_title: "Utiliser la planification IA",
        ai_planning_desc: "Obtenez des recommandations personnalisées et des itinéraires générés automatiquement basés sur vos préférences.",
        feature_optimization: "Optimisation d'itinéraire",
        feature_collaboration: "Planification collaborative",
        feature_scheduling: "Planification intelligente",
        
        // AI Travel Planner Page
        back_to_plan: "Retour au Plan",
        ai_planner_title: "Planificateur de Voyage IA",
        ai_planner_question: "Où voulez-vous aller ?",
        ai_planner_subtitle: "Découvrez des destinations incroyables à Oman et laissez l'IA vous aider à planifier votre voyage parfait",
        ai_planner_search_placeholder: "Rechercher",
        continue_planning: "Continuer la Planification",
        powered_by_ai: "Alimenté par l'IA",
        ai_planner_info: "Pour savoir pourquoi ces options vous sont présentées, cliquez ici.",
        click_here: "cliquez ici",
        sur_title: "Sur",
        sur_location: "Région orientale, Oman",
        musandam_title: "Musandam",
        musandam_location: "Gouvernorat de Musandam, Oman",
        wahiba_sands_title: "Dunes de Wahiba",
        wahiba_sands_location: "Région orientale, Oman",
        ras_al_jinz_title: "Ras Al Jinz",
        ras_al_jinz_location: "Région orientale, Oman",
        wadi_shab_location: "Région orientale, Oman",
        jabal_akhdar_location: "Montagnes Al Hajar, Oman",
        nizwa_location: "Ad Dakhiliyah, Oman",
        
        // Trip Dates Page
        back_to_destinations: "Retour aux Destinations",
        trip_dates_title: "Dates de Voyage",
        trip_dates_heading: "Votre voyage vers la Destination Sélectionnée",
        trip_dates_subtitle: "Choisissez vos dates de voyage",
        arrival_date_label: "Date d'Arrivée",
        departure_date_label: "Date de Départ",
        trip_duration: "Vous resterez X jours",
        continue_btn: "Continuer",
        trip_dates_info: "Vous pouvez toujours modifier vos dates plus tard dans le processus de planification.",
        
        // Travel Companions Page
        back_to_dates: "Retour aux Dates",
        travel_companions_title: "Compagnons de Voyage",
        travel_companions_heading: "Avec qui voyagez-vous ?",
        travel_companions_subtitle: "Cela nous aide à personnaliser vos recommandations de voyage",
        alone_title: "Voyager Seul",
        alone_desc: "Aventure en solo et découverte de soi",
        friend_title: "Avec un Ami",
        friend_desc: "Aventures amusantes avec votre meilleur ami",
        partner_title: "Avec un Partenaire",
        partner_desc: "Évasion romantique ensemble",
        family_title: "En Famille",
        family_desc: "Moments familiaux mémorables",
        children_question: "Voyagez-vous avec des enfants ?",
        yes_option: "Oui",
        no_option: "Non",
        
        // Travel Preferences Page
        back_to_companions: "Retour aux Compagnons",
        travel_preferences_title: "Préférences de Voyage",
        travel_preferences_heading: "Comment voulez-vous passer votre temps ?",
        travel_preferences_subtitle: "Sélectionnez vos activités préférées pour personnaliser votre voyage",
        selection_count: "activités sélectionnées",
        generate_plan_btn: "Générer Mon Plan",
        
        // Trip Loading Page
        loading_title: "Nous créons votre voyage personnalisé...",
        loading_subtitle: "Création de l'itinéraire parfait pour vous",
        
        // Trip Confirmation Page
        confirmation_title: "Votre voyage personnalisé a été envoyé !",
        confirmation_subtitle: "Vérifiez votre boîte de réception ou vos messages pour explorer votre plan de voyage personnalisé.",
        view_trip_btn: "Voir Mon Voyage",
        back_to_home_btn: "Retour à l'Accueil",

        // Culture Page
        culture_title: "Centre d'Identité Culturelle",
        culture_description: "Plongez dans l'histoire, la langue, la cuisine et l'étiquette omanaises avec le Musée du Patrimoine Numérique.",
        culture_feature1: "🕌 Visites de Forts à 360°",
        culture_feature2: "🗣️ Phrases Arabes de Base",

        // Connect Page
        connect_title: "Connecter & Communauté",
        connect_description: "Trouvez d'autres voyageurs, partagez des expériences et organisez des rencontres. C'est votre hub de voyage social.",
        connect_feature1: "👥 Rencontres de Voyageurs",
        connect_feature2: "✍️ Avis Vérifiés",

        // Profile Page
        profile_title: "Mon Profil",
        profile_details_title: "Détails Personnels",
        profile_username: "Nom d'utilisateur",
        profile_country: "Pays",
        profile_edit_info: "Modifier les Infos",
        profile_preferences_title: "Préférences",
        profile_language: "Langue",
        profile_language_value: "Français (Changer)",
        profile_notifications: "Notifications",
        profile_my_bookings: "Mes Réservations",
        profile_my_favorites: "Mes Favoris",
        profile_upcoming_label: "À Venir (1)",
        booking1_title: "Excursion Observation des Dauphins",
        booking1_date: "Mascate, 15 Octobre",
        profile_previous_label: "Précédentes (2)",
        booking2_title: "Visite Guidée du Fort de Nizwa",
        booking2_date: "Terminée: 20 Août",
        profile_future_destinations_label: "Destinations Futures (3)",
        fav1: "Randonnée Jebel Shams",
        fav2: "La Grande Mosquée du Sultan Qaboos",
        fav3: "Camp de Plage Al Khalouf",
        profile_signout: "Se Déconnecter"
    },
    de: {
         // Global
        subtitle: "Wo Jede Reise Ihre Eigene Geschichte Hat",
        select_language_title: "Sprache wählen",
        choose_language: "Wählen Sie Ihre Sprache",
        next_btn: "Weiter",
        explore_oman_btn: "Oman Erkunden",
        alert_ok_btn: "OK",

        // Auth
        auth_welcome: "Marsa beitreten",
        auth_signin: "Anmelden",
        auth_signup: "Registrieren",
        ph_email: "E-Mail-Adresse",
        ph_password: "Passwort",
        auth_forgot_password: "Passwort vergessen?",
        ph_firstname: "Vorname",
        ph_lastname: "Nachname",
        ph_phone: "Telefonnummer",
        ph_fullname: "Vollständiger Name",
        ph_create_password: "Passwort erstellen",
        auth_continue_google: "Mit Google fortfahren",
        auth_skip: "Überspringen",
        
        // Navigation
        nav_home: "Startseite",
        nav_plan: "Planen",
        nav_culture: "Kultur",
        nav_connect: "Community",
        nav_profile: "Profil",

        // Home
        search_placeholder: "Suchen Sie nach Zielen, Aktivitäten oder Kultur...",
        filter_destination: "Ziel",
        filter_activity: "Aktivitätstyp",
        filter_category: "Kategorie",
        filter_price: "Preisbereich",
        filter_date: "Datum",
        clear_filters: "Alle Löschen",
        cancel: "Abbrechen",
        apply_filters: "Filter Anwenden",
        no_results: "Keine Ergebnisse gefunden. Versuchen Sie, Ihre Filter anzupassen.",
        location_permission_title: "Standortzugriff Aktivieren",
        location_permission_description: "Erlauben Sie Marsa, auf Ihren Standort zuzugreifen, um nahegelegene Sehenswürdigkeiten, Restaurants und Aktivitäten für eine personalisierte Erfahrung zu finden.",
        location_benefit1_title: "Nahegelegene Orte Entdecken",
        location_benefit1_desc: "Finden Sie Sehenswürdigkeiten, Restaurants und Aktivitäten in Gehweite",
        location_benefit2_title: "Wegbeschreibungen Erhalten",
        location_benefit2_desc: "Erhalten Sie detaillierte Wegbeschreibungen zu Ihren gewählten Zielen",
        location_benefit3_title: "Echtzeit-Updates",
        location_benefit3_desc: "Erhalten Sie Live-Informationen über Wartezeiten und Verfügbarkeit",
        location_deny: "Nicht Jetzt",
        location_allow: "Standort Erlauben",
        location_privacy: "Ihre Standortdaten werden nur zur Bereitstellung personalisierter Empfehlungen verwendet und niemals an Dritte weitergegeben.",
        back_to_home: "Zurück zur Startseite",
        geological_trips_title: "Geologische Reisen in Oman",
        view_details: "Details Anzeigen",
        wadi_muaydin_title: "Wadi Muaydin",
        wadi_muaydin_desc: "Ein atemberaubendes Wadi mit dramatischen Felsformationen und kristallklaren Becken, perfekt für geologische Erkundung.",
        jabal_akhdar_title: "Jabal Akhdar",
        jabal_akhdar_desc: "Der Grüne Berg, bekannt für seine einzigartigen geologischen Formationen und alte Terrassenlandwirtschaft.",
        wadi_abyad_title: "Wadi Al Abyad",
        wadi_abyad_desc: "Das Weiße Wadi, berühmt für seine Kalksteinformationen und einzigartigen geologischen Merkmale.",
        jabal_shams_title: "Jabal Shams",
        jabal_shams_desc: "Omans höchster Gipfel mit atemberaubenden geologischen Formationen und Panoramablicken.",
        hoota_cave_title: "Al Hoota Höhle",
        hoota_cave_desc: "Ein prächtiges Kalksteinhöhlensystem mit atemberaubenden Stalaktiten- und Stalagmitenformationen.",
        wadi_bani_khalid_title: "Wadi Bani Khalid",
        wadi_bani_khalid_desc: "Ein schönes Wadi mit natürlichen Becken und einzigartigen Felsformationen, perfekt für geologische Studien.",
        wadi_muaydin_category: "Geologische Formation",
        jabal_akhdar_category: "Gebirgskette",
        wadi_abyad_category: "Kalksteinformation",
        jabal_shams_category: "Höchster Gipfel",
        hoota_cave_category: "Höhlensystem",
        wadi_bani_khalid_category: "Natürliche Becken",
        explore_more_btn: "Mehr Erkunden",
        distance_from_city: "Entfernung von der nächsten Stadt",
        travel_time: "Reisezeit",
        difficulty_level: "Schwierigkeitsgrad",
        best_time: "Beste Besuchszeit",
        close: "Schließen",
        get_directions: "Wegbeschreibung",
        vr_map_bar: "Erkunden Sie Oman in 3D-VR",
        vr_map_title: "Oman 3D-Virtuelle Tour",
        vr_map_scale: "Maßstab",
        vr_map_zoom: "Zoom",
        vr_get_directions: "Wegbeschreibung erhalten",
        vr_view_photos: "Fotos anzeigen",
        suggested_title: "Vorschläge für Sie",
        nizwa_fort_title: "Nizwa Fort",
        nizwa_fort_category: "Geschichte & Architektur",
        wadi_shab_title: "Wadi Shab",
        wadi_shab_category: "Abenteuer & Natur",
        rohm_title: "ROHM",
        rohm_category: "Kultur & Veranstaltungen",
        explore_btn: "Erkunden",
        etiquette_guide_title: "Omanischer Etikette-Leitfaden",
        etiquette_guide_subtitle: "Kurze Tipps zu Grüßen und traditionellen Bräuchen für einen respektvollen Besuch.",
        view_guide_btn: "Vollständigen Leitfaden anzeigen",
        featured_routes_title: "Exklusive Veranstaltungen",
        event1_title: "Salalah Khareef Saison",
        event1_date: "21/6 bis 15/8 - Salalah",
        event2_title: "Wüstenabenteuer Nacht",
        event2_date: "22 März - Wahiba Sanddünen",

        // Chatbot
        chatbot_title: "Marsa AI fragen",
        chatbot_welcome_msg: "Hallo! Ich bin Marsa AI. Ich helfe Ihnen gerne bei der Reiseplanung, finde kulturelle Fakten oder empfehle Orte im Oman. Wie kann ich Ihnen heute behilflich sein?",
        chatbot_thinking: "... Denke nach ...",
        ph_chat_input: "Geben Sie Ihre Frage ein...",
        chatbot_error: "Entschuldigung, ich hatte ein Problem beim Finden dieser Information.",
        chatbot_error_retry: "Ich habe gerade Verbindungsprobleme. Bitte versuchen Sie es später erneut.",

        // Plan Page
        plan_title: "Planen Sie Ihre Reise",
        plan_description: "Hier finden Sie den Reiseplan-Ersteller und fertige Routen. Nutzen Sie diesen Bereich, um Ihr omanisches Abenteuer Tag für Tag zu planen.",
        featured_label: "Vorgestellt:",
        plan_feature1: "⭐ Routenoptimierung",
        plan_feature2: "📅 Kollaborative Planung",
        plan_subtitle: "Wie möchten Sie Ihre Reise planen?",
        plan_card_title: "Planen Sie Ihren Weg mit Marsa...",
        plan_card_description: "Erstellen Sie eine Reise mit Ihren gespeicherten Orten oder nutzen Sie KI für personalisierte Empfehlungen, Zusammenarbeit mit Freunden und Organisation Ihrer Reiseideen.",
        manual_planning_title: "Selbst planen",
        manual_planning_desc: "Wählen Sie Ziele, Dauer, Aktivitäten und erstellen Sie Ihr perfektes Itinerar manuell.",
        ai_planning_title: "KI-Planung verwenden",
        ai_planning_desc: "Erhalten Sie personalisierte Empfehlungen und automatisch generierte Itinerare basierend auf Ihren Präferenzen.",
        feature_optimization: "Routenoptimierung",
        feature_collaboration: "Kollaborative Planung",
        feature_scheduling: "Intelligente Terminplanung",
        
        // AI Travel Planner Page
        back_to_plan: "Zurück zum Plan",
        ai_planner_title: "KI-Reiseplaner",
        ai_planner_question: "Wohin möchten Sie gehen?",
        ai_planner_subtitle: "Entdecken Sie erstaunliche Reiseziele in Oman und lassen Sie KI Ihnen bei der Planung Ihrer perfekten Reise helfen",
        ai_planner_search_placeholder: "Suchen",
        continue_planning: "Planung fortsetzen",
        powered_by_ai: "Unterstützt von KI",
        ai_planner_info: "Um zu erfahren, warum Ihnen diese Optionen angezeigt werden, klicken Sie hier.",
        click_here: "klicken Sie hier",
        sur_title: "Sur",
        sur_location: "Östliche Region, Oman",
        musandam_title: "Musandam",
        musandam_location: "Musandam Gouvernement, Oman",
        wahiba_sands_title: "Wahiba Sanddünen",
        wahiba_sands_location: "Östliche Region, Oman",
        ras_al_jinz_title: "Ras Al Jinz",
        ras_al_jinz_location: "Östliche Region, Oman",
        wadi_shab_location: "Östliche Region, Oman",
        jabal_akhdar_location: "Al Hajar Berge, Oman",
        nizwa_location: "Ad Dakhiliyah, Oman",
        
        // Trip Dates Page
        back_to_destinations: "Zurück zu den Zielen",
        trip_dates_title: "Reisedaten",
        trip_dates_heading: "Ihre Reise zum Ausgewählten Ziel",
        trip_dates_subtitle: "Wählen Sie Ihre Reisedaten",
        arrival_date_label: "Ankunftsdatum",
        departure_date_label: "Abreisedatum",
        trip_duration: "Sie werden X Tage bleiben",
        continue_btn: "Weiter",
        trip_dates_info: "Sie können Ihre Daten später im Planungsprozess jederzeit ändern.",
        
        // Travel Companions Page
        back_to_dates: "Zurück zu den Daten",
        travel_companions_title: "Reisebegleiter",
        travel_companions_heading: "Mit wem reisen Sie?",
        travel_companions_subtitle: "Das hilft uns, Ihre Reiseempfehlungen zu personalisieren",
        alone_title: "Allein Reisen",
        alone_desc: "Solo-Abenteuer und Selbstfindung",
        friend_title: "Mit einem Freund",
        friend_desc: "Spaßige Abenteuer mit Ihrem besten Freund",
        partner_title: "Mit einem Partner",
        partner_desc: "Romantischer Kurzurlaub zusammen",
        family_title: "Mit der Familie",
        family_desc: "Unvergessliche Familienmomente",
        children_question: "Reisen Sie mit Kindern?",
        yes_option: "Ja",
        no_option: "Nein",
        
        // Travel Preferences Page
        back_to_companions: "Zurück zu den Begleitern",
        travel_preferences_title: "Reisepräferenzen",
        travel_preferences_heading: "Wie möchten Sie Ihre Zeit verbringen?",
        travel_preferences_subtitle: "Wählen Sie Ihre bevorzugten Aktivitäten aus, um Ihre Reise zu personalisieren",
        selection_count: "Aktivitäten ausgewählt",
        generate_plan_btn: "Meinen Plan erstellen",
        
        // Trip Loading Page
        loading_title: "Wir erstellen Ihre personalisierte Reise...",
        loading_subtitle: "Erstellung des perfekten Reiseplans für Sie",
        
        // Trip Confirmation Page
        confirmation_title: "Ihre personalisierte Reise wurde gesendet!",
        confirmation_subtitle: "Überprüfen Sie Ihren Posteingang oder Ihre Nachrichten, um Ihren maßgeschneiderten Reiseplan zu erkunden.",
        view_trip_btn: "Meine Reise anzeigen",
        back_to_home_btn: "Zurück zur Startseite",

        // Culture Page
        culture_title: "Kulturelles Identitätszentrum",
        culture_description: "Tauchen Sie mit dem Digitalen Kulturerbe-Museum tief in die omanische Geschichte, Sprache, Küche und Etikette ein.",
        culture_feature1: "🕌 360°-Fort-Touren",
        culture_feature2: "🗣️ Grundlegende arabische Phrasen",

        // Connect Page
        connect_title: "Verbinden & Community",
        connect_description: "Finden Sie Mitreisende, tauschen Sie Erfahrungen aus und organisieren Sie Treffen. Dies ist Ihr soziales Reisezentrum.",
        connect_feature1: "👥 Reisenden-Treffen",
        connect_feature2: "✍️ Verifizierte Bewertungen",

        // Profile Page
        profile_title: "Mein Profil",
        profile_details_title: "Persönliche Details",
        profile_username: "Benutzername",
        profile_country: "Land",
        profile_edit_info: "Infos bearbeiten",
        profile_preferences_title: "Präferenzen",
        profile_language: "Sprache",
        profile_language_value: "Deutsch (Ändern)",
        profile_notifications: "Benachrichtigungen",
        profile_my_bookings: "Meine Buchungen",
        profile_my_favorites: "Meine Favoriten",
        profile_upcoming_label: "Anstehend (1)",
        booking1_title: "Delfinbeobachtungstour",
        booking1_date: "Maskat, 15. Okt.",
        profile_previous_label: "Vorherige (2)",
        booking2_title: "Geführter Besuch im Nizwa Fort",
        booking2_date: "Abgeschlossen: 20. Aug.",
        profile_future_destinations_label: "Zukünftige Ziele (3)",
        fav1: "Jebel Shams Wanderung",
        fav2: "Die Sultan-Qabus-Moschee",
        fav3: "Al Khalouf Strandcamp",
        profile_signout: "Abmelden"
    },
    zh: {
        // Global
        subtitle: "每一次旅程都有自己的故事",
        select_language_title: "选择语言",
        choose_language: "选择您的语言",
        next_btn: "下一步",
        explore_oman_btn: "探索阿曼",
        alert_ok_btn: "确定",

        // Auth
        auth_welcome: "加入马尔萨",
        auth_signin: "登录",
        auth_signup: "注册",
        ph_email: "电子邮件地址",
        ph_password: "密码",
        auth_forgot_password: "忘记密码?",
        ph_firstname: "名字",
        ph_lastname: "姓氏",
        ph_phone: "电话号码",
        ph_fullname: "全名",
        ph_create_password: "创建密码",
        auth_continue_google: "使用 Google 继续",
        auth_skip: "跳过",
        
        // Navigation
        nav_home: "首页",
        nav_plan: "计划",
        nav_culture: "文化",
        nav_connect: "社区",
        nav_profile: "个人资料",

        // Home
        search_placeholder: "搜索目的地、活动或文化...",
        filter_destination: "目的地",
        filter_activity: "活动类型",
        filter_category: "类别",
        filter_price: "价格范围",
        filter_date: "日期",
        clear_filters: "清除全部",
        cancel: "取消",
        apply_filters: "应用筛选器",
        no_results: "未找到结果。尝试调整您的筛选器。",
        location_permission_title: "启用位置访问",
        location_permission_description: "允许 Marsa 访问您的位置，以找到附近的景点、餐厅和活动，获得个性化体验。",
        location_benefit1_title: "发现附近地点",
        location_benefit1_desc: "找到步行距离内的景点、餐厅和活动",
        location_benefit2_title: "获取路线",
        location_benefit2_desc: "获得前往您选择目的地的详细路线指引",
        location_benefit3_title: "实时更新",
        location_benefit3_desc: "获取等待时间和可用性的实时信息",
        location_deny: "暂不",
        location_allow: "允许位置",
        location_privacy: "您的位置数据仅用于提供个性化推荐，绝不会与第三方共享。",
        back_to_home: "返回首页",
        geological_trips_title: "阿曼地质之旅",
        view_details: "查看详情",
        wadi_muaydin_title: "穆艾丁峡谷",
        wadi_muaydin_desc: "一个令人惊叹的峡谷，拥有戏剧性的岩层和清澈的池塘，非常适合地质探索。",
        jabal_akhdar_title: "绿山",
        jabal_akhdar_desc: "绿山，以其独特的地质构造和古老的梯田农业而闻名。",
        wadi_abyad_title: "白峡谷",
        wadi_abyad_desc: "白峡谷，以其石灰岩构造和独特的地质特征而闻名。",
        jabal_shams_title: "太阳山",
        jabal_shams_desc: "阿曼的最高峰，提供令人叹为观止的地质构造和全景景观。",
        hoota_cave_title: "胡塔洞穴",
        hoota_cave_desc: "一个壮观的石灰岩洞穴系统，拥有令人惊叹的钟乳石和石笋构造。",
        wadi_bani_khalid_title: "巴尼·哈立德峡谷",
        wadi_bani_khalid_desc: "一个美丽的峡谷，拥有天然池塘和独特的岩层，非常适合地质研究。",
        wadi_muaydin_category: "地质构造",
        jabal_akhdar_category: "山脉",
        wadi_abyad_category: "石灰岩构造",
        jabal_shams_category: "最高峰",
        hoota_cave_category: "洞穴系统",
        wadi_bani_khalid_category: "天然池塘",
        explore_more_btn: "探索更多",
        distance_from_city: "距离最近城市的距离",
        travel_time: "旅行时间",
        difficulty_level: "难度等级",
        best_time: "最佳访问时间",
        close: "关闭",
        get_directions: "获取路线",
        vr_map_bar: "在3D虚拟现实中探索阿曼",
        vr_map_title: "阿曼3D虚拟之旅",
        vr_map_scale: "比例",
        vr_map_zoom: "缩放",
        vr_get_directions: "获取路线",
        vr_view_photos: "查看照片",
        suggested_title: "为您推荐",
        nizwa_fort_title: "尼兹瓦堡",
        nizwa_fort_category: "历史与建筑",
        wadi_shab_title: "瓦迪沙布",
        wadi_shab_category: "冒险与自然",
        rohm_title: "皇家歌剧院",
        rohm_category: "文化与活动",
        explore_btn: "探索",
        etiquette_guide_title: "阿曼礼仪指南",
        etiquette_guide_subtitle: "关于问候和传统习俗的快速提示，以实现一次尊重的访问。",
        view_guide_btn: "查看完整指南",
        featured_routes_title: "独家活动",
        event1_title: "塞拉莱卡里夫季节",
        event1_date: "6月21日至8月15日 - 塞拉莱",
        event2_title: "沙漠冒险之夜",
        event2_date: "3月22日 - 瓦希巴沙丘",

        // Chatbot
        chatbot_title: "咨询 Marsa AI",
        chatbot_welcome_msg: "您好! 我是 Marsa AI。我可以帮助您计划旅行、查找文化事实或推荐阿曼的地点。今天我能为您提供什么帮助？",
        chatbot_thinking: "... 正在思考 ...",
        ph_chat_input: "输入您的问题...",
        chatbot_error: "抱歉，我在查找该信息时遇到了问题。",
        chatbot_error_retry: "我现在连接有问题。请稍后再试。",

        // Plan Page
        plan_title: "计划您的旅程",
        plan_description: "这里是行程构建器和现成路线所在的地方。使用此部分来规划您的阿曼冒险，日复一日。",
        featured_label: "特色：",
        plan_feature1: "⭐ 路线优化",
        plan_feature2: "📅 协作规划",
        plan_subtitle: "您想如何规划您的旅行？",
        plan_card_title: "与Marsa一起规划您的旅程...",
        plan_card_description: "使用您保存的地点创建旅行，或使用AI获得个性化推荐，与朋友协作并组织您的旅行想法。",
        manual_planning_title: "自己规划",
        manual_planning_desc: "选择目的地、持续时间、活动，手动创建您的完美行程。",
        ai_planning_title: "使用AI规划",
        ai_planning_desc: "根据您的偏好获得个性化推荐和自动生成的行程。",
        feature_optimization: "路线优化",
        feature_collaboration: "协作规划",
        feature_scheduling: "智能调度",
        
        // AI Travel Planner Page
        back_to_plan: "返回计划",
        ai_planner_title: "AI旅行规划师",
        ai_planner_question: "您想去哪里？",
        ai_planner_subtitle: "发现阿曼的惊人目的地，让AI帮助您规划完美的旅行",
        ai_planner_search_placeholder: "搜索",
        continue_planning: "继续规划",
        powered_by_ai: "由AI驱动",
        ai_planner_info: "要了解为什么显示这些选项，请点击这里。",
        click_here: "点击这里",
        sur_title: "苏尔",
        sur_location: "东部地区，阿曼",
        musandam_title: "穆桑达姆",
        musandam_location: "穆桑达姆省，阿曼",
        wahiba_sands_title: "瓦希巴沙丘",
        wahiba_sands_location: "东部地区，阿曼",
        ras_al_jinz_title: "拉斯金兹",
        ras_al_jinz_location: "东部地区，阿曼",
        wadi_shab_location: "东部地区，阿曼",
        jabal_akhdar_location: "哈杰尔山脉，阿曼",
        nizwa_location: "内地区，阿曼",
        
        // Trip Dates Page
        back_to_destinations: "返回目的地",
        trip_dates_title: "旅行日期",
        trip_dates_heading: "您前往选定目的地的旅行",
        trip_dates_subtitle: "选择您的旅行日期",
        arrival_date_label: "到达日期",
        departure_date_label: "出发日期",
        trip_duration: "您将停留X天",
        continue_btn: "继续",
        trip_dates_info: "您可以在规划过程中随时修改您的日期。",
        
        // Travel Companions Page
        back_to_dates: "返回日期",
        travel_companions_title: "旅行同伴",
        travel_companions_heading: "您和谁一起旅行？",
        travel_companions_subtitle: "这帮助我们为您个性化旅行推荐",
        alone_title: "独自旅行",
        alone_desc: "独自冒险和自我发现",
        friend_title: "与朋友",
        friend_desc: "与您最好的朋友一起的有趣冒险",
        partner_title: "与伴侣",
        partner_desc: "浪漫的二人世界",
        family_title: "与家人",
        family_desc: "难忘的家庭时光",
        children_question: "您是否与孩子一起旅行？",
        yes_option: "是",
        no_option: "否",
        
        // Travel Preferences Page
        back_to_companions: "返回同伴",
        travel_preferences_title: "旅行偏好",
        travel_preferences_heading: "您想如何度过时间？",
        travel_preferences_subtitle: "选择您喜欢的活动来个性化您的旅行",
        selection_count: "个活动已选择",
        generate_plan_btn: "生成我的计划",
        
        // Trip Loading Page
        loading_title: "我们正在为您构建个性化旅行...",
        loading_subtitle: "为您创建完美的行程",
        
        // Trip Confirmation Page
        confirmation_title: "您的个性化旅行已发送！",
        confirmation_subtitle: "请查看您的收件箱或消息以探索您的定制旅行计划。",
        view_trip_btn: "查看我的旅行",
        back_to_home_btn: "返回首页",

        // Culture Page
        culture_title: "文化身份中心",
        culture_description: "通过数字遗产博物馆深入了解阿曼的历史、语言、美食和礼仪。",
        culture_feature1: "🕌 360° 堡垒游览",
        culture_feature2: "🗣️ 基础阿拉伯语短语",

        // Connect Page
        connect_title: "联系与社区",
        connect_description: "寻找同伴，分享经验，组织聚会。这是您的社交旅行中心。",
        connect_feature1: "👥 旅客聚会",
        connect_feature2: "✍️ 经过验证的评论",

        // Profile Page
        profile_title: "我的个人资料",
        profile_details_title: "个人详情",
        profile_username: "用户名",
        profile_country: "国家/地区",
        profile_edit_info: "编辑信息",
        profile_preferences_title: "偏好设置",
        profile_language: "语言",
        profile_language_value: "中文 (更改)",
        profile_notifications: "通知",
        profile_my_bookings: "我的预订",
        profile_my_favorites: "我的收藏",
        profile_upcoming_label: "即将到来 (1)",
        booking1_title: "观赏海豚之旅",
        booking1_date: "马斯喀特，10月15日",
        profile_previous_label: "以前 (2)",
        booking2_title: "尼兹瓦堡导览参观",
        booking2_date: "完成: 8月20日",
        profile_future_destinations_label: "未来目的地 (3)",
        fav1: "杰贝尔沙姆斯徒步",
        fav2: "苏丹卡布斯大清真寺",
        fav3: "Al Khalouf 海滩露营",
        profile_signout: "退出"
    }
};

// --- Application State and Navigation ---
let appState = {
    currentPage: 'language',
    selectedLanguage: 'en', // Default to English
    authMode: 'signin', // 'signin' or 'signup'
    profileTab: 'bookings', // 'bookings' or 'favorites'
    apiKey: "", // Placeholder for Gemini API Key
    apiUrl: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent"
};

const pages = ['language', 'auth', 'home', 'plan', 'culture', 'community', 'connect', 'geological', 'ai-planner', 'ai-planning-dates', 'ai-travel-planning', 'trip-dates', 'travel-companions', 'travel-preferences', 'trip-loading', 'trip-confirmation', 'profile'];
const navButtons = {}; // Populated in init

/**
 * Renders the correct application page by managing display properties.
 * @param {string} pageId - The ID of the page to show (e.g., 'home', 'auth').
 */
function renderPage(pageId) {
    appState.currentPage = pageId;

    // Hide all pages with animation
    pages.forEach(id => {
        const pageElement = document.getElementById(`page-${id}`);
        if (pageElement) {
            pageElement.classList.add('hidden');
            pageElement.classList.remove('animate-fade-in');
        }
    });

    // Show the requested page with animation
    const nextPageElement = document.getElementById(`page-${pageId}`);
    if (nextPageElement) {
        nextPageElement.classList.remove('hidden');
        // Add animation class after a brief delay
        setTimeout(() => {
            nextPageElement.classList.add('animate-fade-in');
        }, 50);
        // Scroll to top when page changes
        document.getElementById('content-area').scrollTop = 0;
    }

    // Manage Bottom Nav visibility
    const bottomNav = document.getElementById('bottom-nav');
    if (['home', 'plan', 'culture', 'connect', 'profile'].includes(pageId)) {
        bottomNav.classList.remove('hidden');
        setActiveNav(pageId); // Ensure the correct nav item is highlighted
    } else {
        bottomNav.classList.add('hidden');
    }
    
    // Re-render icons after page change
    lucide.createIcons();

    // Page-specific initialization
    if (pageId === 'ai-planning-dates') {
        // Re-initialize date inputs when page is shown
        setTimeout(() => {
            initializeAIPlanningDates();
        }, 100);
    } else if (pageId === 'ai-travel-planning') {
        // Re-initialize travel planning when page is shown
        console.log('=== RENDERING AI TRAVEL PLANNING PAGE ===');
        setTimeout(() => {
            console.log('About to initialize AI Travel Planning...');
            initializeAITravelPlanning();
        }, 100);
    } else if (pageId === 'community') {
        // Initialize community page
        setTimeout(() => {
            initializeCommunityPage();
        }, 100);
    }

    // Translate current view every time a page is rendered
    translateApp(appState.selectedLanguage);
}

/**
 * CORE FUNCTION: Translates the app content based on the selected language code.
 * @param {string} langCode - The two-letter language code (e.g., 'en', 'ar').
 */
function translateApp(langCode) {
    const currentTranslations = translations[langCode] || translations['en'];
    const elements = document.querySelectorAll('[data-translate-key]');
    const body = document.body;

    // 1. Handle RTL (Right-to-Left) direction
    if (langCode === 'ar') {
        body.setAttribute('dir', 'rtl');
    } else {
        body.removeAttribute('dir');
    }

    // 2. Apply translations
    elements.forEach(el => {
        const key = el.getAttribute('data-translate-key');
        const attribute = el.getAttribute('data-translate-attribute');
        const isHtml = el.getAttribute('data-translate-html') === 'true';
        const translation = currentTranslations[key] || el.textContent;

        if (translation) {
            if (attribute === 'placeholder') {
                el.setAttribute('placeholder', translation);
            } else if (attribute === 'value') {
                el.setAttribute('value', translation);
            } else if (isHtml) {
                // HTML content - convert \n to <br>
                el.innerHTML = translation.replace(/\n/g, '<br>');
            } else {
                // Regular text content
                el.textContent = translation;
            }
        }
    });

    // 3. Update the specific display element for current language on Profile page
    const langDisplay = document.getElementById('current-language-display');
    if (langDisplay) {
        const selectedOption = document.querySelector(`#language-select option[value="${langCode}"]`);
        const langName = selectedOption ? selectedOption.textContent.trim() : 'Unknown';
        const changeText = currentTranslations['profile_language_value'].replace(/ \(.+\)/, ''); // Remove (Change) or equivalent
        langDisplay.textContent = `${langName} (${changeText})`;
    }

    // 4. Initialize RTL navigation for suggestions
    initializeRTLNavigation();
}

// Initialize RTL navigation for suggestions
function initializeRTLNavigation() {
    const container = document.getElementById('suggestions-container');
    if (!container) return;
    
    const isRTL = document.body.getAttribute('dir') === 'rtl';
    
    if (isRTL) {
        // Set RTL direction for the container
        container.style.direction = 'rtl';
        container.style.textAlign = 'right';
        
        // Reverse the order of cards in RTL
        const cards = Array.from(container.children);
        cards.reverse();
        cards.forEach(card => container.appendChild(card));
    } else {
        // Reset to LTR
        container.style.direction = 'ltr';
        container.style.textAlign = 'left';
    }
    
    // Update button states
    updateScrollButtonStates();
}

/**
 * Handles the language selection from the dropdown and updates the next button state.
 * @param {string} langCode - The selected language value (e.g., 'en', 'ar').
 */
function handleLanguageSelect(langCode) {
    appState.selectedLanguage = langCode;
    const nextBtn = document.getElementById('lang-next-btn');

    if (langCode && langCode !== "") {
        nextBtn.disabled = false;
        nextBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        nextBtn.classList.add('hover:bg-marsa-accent/90', 'hover:scale-105');
    } else {
        nextBtn.disabled = true;
        nextBtn.classList.add('opacity-50', 'cursor-not-allowed');
        nextBtn.classList.remove('hover:bg-marsa-accent/90', 'hover:scale-105');
    }

    // Apply translation immediately on selection
    translateApp(langCode);
}

/** Moves from the Language Page to the Authentication Page. */
function nextStep() {
    if (appState.selectedLanguage) {
        renderPage('auth');
    }
}

/**
 * Switches between Sign In and Sign Up forms.
 * @param {string} mode - 'signin' or 'signup'.
 */
function setAuthMode(mode) {
    appState.authMode = mode;
    document.getElementById('form-signin').classList.toggle('hidden', mode === 'signup');
    document.getElementById('form-signup').classList.toggle('hidden', mode === 'signin');

    // Update tab styling with smooth transitions
    const signinTab = document.getElementById('tab-signin');
    const signupTab = document.getElementById('tab-signup');
    
    if (mode === 'signin') {
        signinTab.classList.add('text-white', 'border-orange-500');
        signinTab.classList.remove('text-white/70', 'border-transparent');
        signupTab.classList.add('text-white/70', 'border-transparent');
        signupTab.classList.remove('text-white', 'border-orange-500');
    } else {
        signupTab.classList.add('text-white', 'border-orange-500');
        signupTab.classList.remove('text-white/70', 'border-transparent');
        signinTab.classList.add('text-white/70', 'border-transparent');
        signinTab.classList.remove('text-white', 'border-orange-500');
    }
}

/**
 * Sets the active state for the bottom navigation bar.
 * @param {string} navId - The ID of the navigation item (e.g., 'home', 'plan').
 */
function setActiveNav(navId) {
    renderPage(navId);
    
    // Reset all nav icons to gray and transparent
    const navKeys = Object.keys(navButtons);
    navKeys.forEach(key => {
        const btn = navButtons[key];
        if (btn) {
            btn.classList.remove('text-marsa-primary');
            btn.classList.add('text-gray-400');
        }
    });

    // Highlight the active one
    const activeNavBtn = navButtons[navId];
    if (activeNavBtn) {
        activeNavBtn.classList.add('text-marsa-primary');
        activeNavBtn.classList.remove('text-gray-400');
    }
}

/**
 * Toggles the view inside the Profile page between Bookings and Favorites.
 * @param {string} tabId - 'bookings' or 'favorites'.
 */
function setProfileTab(tabId) {
    appState.profileTab = tabId;

    const isBookings = (tabId === 'bookings');

    // Tab Buttons Styling with smooth transitions
    const bookingsTab = document.getElementById('bookings-tab');
    const favoritesTab = document.getElementById('favorites-tab');
    
    if (isBookings) {
        bookingsTab.classList.add('text-marsa-primary', 'border-marsa-primary');
        bookingsTab.classList.remove('text-gray-400', 'border-transparent');
        favoritesTab.classList.add('text-gray-400', 'border-transparent');
        favoritesTab.classList.remove('text-marsa-primary', 'border-marsa-primary');
    } else {
        favoritesTab.classList.add('text-marsa-primary', 'border-marsa-primary');
        favoritesTab.classList.remove('text-gray-400', 'border-transparent');
        bookingsTab.classList.add('text-gray-400', 'border-transparent');
        bookingsTab.classList.remove('text-marsa-primary', 'border-marsa-primary');
    }

    // Tab Content Visibility with animation
    const bookingsContent = document.getElementById('tab-content-bookings');
    const favoritesContent = document.getElementById('tab-content-favorites');
    
    if (isBookings) {
        bookingsContent.classList.remove('hidden');
        favoritesContent.classList.add('hidden');
    } else {
        favoritesContent.classList.remove('hidden');
        bookingsContent.classList.add('hidden');
    }
}

// --- Custom Alert/Modal (Replaces alert() and confirm()) ---
function showCustomAlert(message) {
    document.getElementById('alert-message').innerText = message;
    const modal = document.getElementById('custom-alert-modal');
    modal.classList.remove('hidden');
    modal.classList.add('animate-fade-in');
}

function closeCustomAlert() {
    const modal = document.getElementById('custom-alert-modal');
    modal.classList.add('hidden');
    modal.classList.remove('animate-fade-in');
}

// --- Language Modal Functions ---
function toggleLanguageModal() {
    const modal = document.getElementById('language-modal');
    modal.classList.toggle('hidden');
    
    if (!modal.classList.contains('hidden')) {
        // Show current language selection
        updateLanguageModalSelection();
        // Re-render icons after modal opens
        lucide.createIcons();
    }
}

function updateLanguageModalSelection() {
    // Hide all check marks
    const checks = document.querySelectorAll('[id^="check-"]');
    checks.forEach(check => check.classList.add('hidden'));
    
    // Show check mark for current language
    const currentCheck = document.getElementById(`check-${appState.selectedLanguage}`);
    if (currentCheck) {
        currentCheck.classList.remove('hidden');
    }
}

function changeLanguage(langCode) {
    // Update app state
    appState.selectedLanguage = langCode;
    
    // Update the language display in profile
    updateLanguageDisplay();
    
    // Apply translation to the entire app
    translateApp(langCode);
    
    // Update modal selection
    updateLanguageModalSelection();
    
    // Show success message
    showCustomAlert(`Language changed to ${getLanguageName(langCode)}`);
}

function updateLanguageDisplay() {
    const langDisplay = document.getElementById('current-language-display');
    if (langDisplay) {
        const langName = getLanguageName(appState.selectedLanguage);
        const changeText = translations[appState.selectedLanguage]?.['profile_language_value']?.replace(/ \(.+\)/, '') || 'Change';
        langDisplay.textContent = `${langName} (${changeText})`;
    }
}

function getLanguageName(langCode) {
    const languageNames = {
        'en': 'English',
        'ar': 'العربية',
        'fr': 'Français',
        'de': 'Deutsch',
        'zh': 'Mandarin (普通话)'
    };
    return languageNames[langCode] || 'English';
}

// --- Sign Out Function ---
function signOut() {
    // Show confirmation message
    showCustomAlert('You have been signed out successfully.');
    
    // Reset app state to initial state
    appState.currentPage = 'language';
    appState.selectedLanguage = 'en'; // Reset to default language
    
    // Hide bottom navigation
    const bottomNav = document.getElementById('bottom-nav');
    bottomNav.classList.add('hidden');
    
    // Navigate back to language selection page
    renderPage('language');
    
    // Re-render icons after page change
    lucide.createIcons();
}

// --- Chatbot Logic ---

/** Toggles the visibility of the chatbot modal. */
function toggleChatbot() {
    showMarsaAIModal();
}

/** Shows the Marsa AI Coming Soon modal. */
function showMarsaAIModal() {
    const modal = document.getElementById('marsa-ai-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.style.animation = 'fadeIn 0.3s ease-out';
    }
}

/** Hides the Marsa AI Coming Soon modal. */
function hideMarsaAIModal() {
    const modal = document.getElementById('marsa-ai-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// --- Tour Guide Modal Functions ---
function showTourGuideModal() {
    const modal = document.getElementById('tour-guide-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.style.animation = 'fadeIn 0.3s ease-out';
        // Re-render icons after modal opens
        lucide.createIcons();
    }
}

function hideTourGuideModal() {
    const modal = document.getElementById('tour-guide-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function viewGuideProfile(guideId) {
    // Placeholder function for viewing guide profile
    showCustomAlert(`Viewing profile for guide: ${guideId}`);
}

function bookGuide(guideId) {
    // Placeholder function for booking guide
    showCustomAlert(`Booking guide: ${guideId}`);
}

// --- Trip Planning Functions ---

/** Starts manual trip planning process. */
function startManualPlanning() {
    renderPage('plan');
}

/** Opens AI Planning Modal */
function openAIPlanningModal() {
    // Navigate directly to the plan page instead of showing modal
    renderPage('plan');
}

/** Starts AI-powered trip planning process. */
function startAIPlanning() {
    renderPage('ai-planning-dates');
}

/** Continues AI planning process. */
function continueAIPlanning() {
    renderPage('plan');
}

// --- AI Planning Date Selection Functions ---

/** Global variables for AI planning */
let aiPlanningData = {
    arrivalDate: null,
    departureDate: null,
    duration: 0,
    selectedLocations: []
};

/** Initialize AI planning dates page */
function initializeAIPlanningDates() {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    const arrivalInput = document.getElementById('arrival-date');
    const departureInput = document.getElementById('departure-date');
    
    if (arrivalInput) {
        arrivalInput.min = today;
        arrivalInput.addEventListener('change', handleArrivalDateChange);
    }
    
    if (departureInput) {
        departureInput.min = today;
        departureInput.addEventListener('change', handleDepartureDateChange);
    }
}

/** Handle arrival date change */
function handleArrivalDateChange(event) {
    const arrivalDate = event.target.value;
    const departureInput = document.getElementById('departure-date');
    
    aiPlanningData.arrivalDate = arrivalDate;
    
    // Update departure date minimum to be after arrival date
    if (arrivalDate && departureInput) {
        const nextDay = new Date(arrivalDate);
        nextDay.setDate(nextDay.getDate() + 1);
        departureInput.min = nextDay.toISOString().split('T')[0];
        
        // If departure date is before arrival date, clear it
        if (departureInput.value && departureInput.value <= arrivalDate) {
            departureInput.value = '';
            aiPlanningData.departureDate = null;
            updateTripDuration();
        }
    }
    
    updateTripDuration();
}

/** Handle departure date change */
function handleDepartureDateChange(event) {
    const departureDate = event.target.value;
    aiPlanningData.departureDate = departureDate;
    updateTripDuration();
}

/** Calculate and update trip duration */
function updateTripDuration() {
    const durationDisplay = document.getElementById('trip-duration');
    const durationDays = document.getElementById('duration-days');
    const continueBtn = document.getElementById('continue-dates-btn');
    
    if (aiPlanningData.arrivalDate && aiPlanningData.departureDate) {
        const arrival = new Date(aiPlanningData.arrivalDate);
        const departure = new Date(aiPlanningData.departureDate);
        
        // Calculate difference in days
        const timeDiff = departure.getTime() - arrival.getTime();
        const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
        
        if (daysDiff > 0) {
            aiPlanningData.duration = daysDiff;
            durationDays.textContent = daysDiff;
            durationDisplay.classList.remove('hidden');
            continueBtn.disabled = false;
        } else {
            // Invalid date range
            durationDisplay.classList.add('hidden');
            continueBtn.disabled = true;
            showCustomAlert('Departure date must be after arrival date');
        }
    } else {
        durationDisplay.classList.add('hidden');
        continueBtn.disabled = true;
    }
}

/** Continue to next planning step */
function continueToNextPlanningStep() {
    if (aiPlanningData.arrivalDate && aiPlanningData.departureDate && aiPlanningData.duration > 0) {
        // Store the planning data for use in next steps
        localStorage.setItem('aiPlanningData', JSON.stringify(aiPlanningData));
        
        // Navigate to travel planning step
        renderPage('ai-travel-planning');
    } else {
        showCustomAlert('Please select both arrival and departure dates');
    }
}

// --- AI Travel Planning Functions ---

/** Initialize AI travel planning page */
function initializeAITravelPlanning() {
    console.log('=== INITIALIZING AI TRAVEL PLANNING ===');
    
    // Load existing planning data
    const savedData = localStorage.getItem('aiPlanningData');
    if (savedData) {
        aiPlanningData = { ...aiPlanningData, ...JSON.parse(savedData) };
        console.log('Loaded saved data:', aiPlanningData);
    }
    
    // Initialize selected destinations if not exists
    if (!aiPlanningData.selectedDestinations) {
        aiPlanningData.selectedDestinations = [];
    }
    
    console.log('Current selections:', aiPlanningData.selectedDestinations);
    
    // Add click event listeners to destination cards
    const destinationCards = document.querySelectorAll('.destination-card');
    console.log('Found destination cards:', destinationCards.length);
    
    if (destinationCards.length === 0) {
        console.error('No destination cards found!');
        return;
    }
    
    destinationCards.forEach((card, index) => {
        console.log(`Setting up card ${index + 1}:`, card.dataset.destination);
        
        // Add click event listener to the entire card
        card.addEventListener('click', function(event) {
            console.log('=== CARD CLICKED ===');
            console.log('Event target:', event.target);
            console.log('Card dataset:', card.dataset);
            handleDestinationSelection(event);
        });
        
        // Add specific click handler for checkboxes to prevent double-triggering
        const checkbox = card.querySelector('.destination-checkbox');
        if (checkbox) {
            checkbox.addEventListener('click', function(event) {
                event.stopPropagation(); // Prevent card click from firing
                console.log('=== CHECKBOX CLICKED ===');
                handleDestinationSelection(event);
            });
        }
        
        // Restore selection state
        const destination = card.dataset.destination;
        if (aiPlanningData.selectedDestinations.includes(destination)) {
            console.log('Restoring selection for:', destination);
            card.classList.add('selected');
            const checkbox = card.querySelector('.destination-checkbox');
            const checkIcon = card.querySelector('.destination-checkbox i');
            if (checkbox) checkbox.classList.add('selected');
            if (checkIcon) checkIcon.classList.remove('hidden');
        }
    });
    
    // Add search functionality
    const searchInput = document.getElementById('destination-search');
    if (searchInput) {
        searchInput.addEventListener('input', handleDestinationSearch);
        console.log('Search input initialized');
    } else {
        console.error('Search input not found!');
    }
    
    // Update UI based on current selections
    updateDestinationSelectionUI();
    
    console.log('=== INITIALIZATION COMPLETE ===');
}

/** Handle destination card selection */
function handleDestinationSelection(event) {
    event.preventDefault();
    
    // Find the card element (either clicked directly or parent of checkbox)
    let card = event.currentTarget;
    if (card.classList.contains('destination-checkbox')) {
        card = card.closest('.destination-card');
    }
    
    const destination = card.dataset.destination;
    const checkbox = card.querySelector('.destination-checkbox');
    const checkIcon = card.querySelector('.destination-checkbox i');
    
    console.log('Destination clicked:', destination);
    console.log('Current selections:', aiPlanningData.selectedDestinations);
    
    // Toggle selection
    if (aiPlanningData.selectedDestinations.includes(destination)) {
        // Remove from selection
        aiPlanningData.selectedDestinations = aiPlanningData.selectedDestinations.filter(dest => dest !== destination);
        card.classList.remove('selected');
        if (checkbox) checkbox.classList.remove('selected');
        if (checkIcon) checkIcon.classList.add('hidden');
        console.log('Removed from selection:', destination);
    } else {
        // Add to selection
        aiPlanningData.selectedDestinations.push(destination);
        card.classList.add('selected');
        if (checkbox) checkbox.classList.add('selected');
        if (checkIcon) checkIcon.classList.remove('hidden');
        console.log('Added to selection:', destination);
    }
    
    console.log('Updated selections:', aiPlanningData.selectedDestinations);
    
    // Update UI
    updateDestinationSelectionUI();
    
    // Save data
    localStorage.setItem('aiPlanningData', JSON.stringify(aiPlanningData));
}

/** Handle destination search */
function handleDestinationSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    const destinationCards = document.querySelectorAll('.destination-card');
    
    destinationCards.forEach(card => {
        const destinationName = card.querySelector('h3').textContent.toLowerCase();
        const region = card.querySelector('p').textContent.toLowerCase();
        const description = card.querySelector('p:last-child').textContent.toLowerCase();
        
        if (destinationName.includes(searchTerm) || region.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

/** Update destination selection UI */
function updateDestinationSelectionUI() {
    console.log('=== UPDATING DESTINATION SELECTION UI ===');
    console.log('Selected destinations:', aiPlanningData.selectedDestinations);
    
    const summary = document.getElementById('selected-destinations-summary');
    const count = document.getElementById('selected-count');
    const generateBtn = document.getElementById('generate-plan-btn');
    
    console.log('Summary element:', summary);
    console.log('Count element:', count);
    console.log('Generate button:', generateBtn);
    
    const selectedCount = aiPlanningData.selectedDestinations.length;
    console.log('Selected count:', selectedCount);
    
    if (selectedCount > 0) {
        if (summary) summary.classList.remove('hidden');
        if (count) count.textContent = selectedCount;
        if (generateBtn) {
            generateBtn.disabled = false;
            generateBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            generateBtn.style.opacity = '1';
            generateBtn.style.cursor = 'pointer';
            console.log('Button enabled - should be clickable now');
        }
        console.log('UI updated: showing selections');
    } else {
        if (summary) summary.classList.add('hidden');
        if (generateBtn) {
            generateBtn.disabled = true;
            generateBtn.classList.add('opacity-50', 'cursor-not-allowed');
            generateBtn.style.opacity = '0.5';
            generateBtn.style.cursor = 'not-allowed';
            console.log('Button disabled - not clickable');
        }
        console.log('UI updated: hiding selections');
    }
}

/** Generate AI travel plan */
function generateAITravelPlan() {
    console.log('=== GENERATING AI TRAVEL PLAN ===');
    console.log('Selected destinations:', aiPlanningData.selectedDestinations);
    console.log('Button clicked - function called');
    
    if (aiPlanningData.selectedDestinations.length > 0) {
        console.log('Destinations selected, proceeding to travel companions page');
        
        // Store the updated planning data
        localStorage.setItem('aiPlanningData', JSON.stringify(aiPlanningData));
        
        // Show loading message
        showCustomAlert('Generating your personalized AI travel plan... This may take a moment.');
        
        // For now, navigate to travel companions page
        // In a real implementation, this would call an AI service
        setTimeout(() => {
            console.log('Navigating to travel companions page');
            renderPage('travel-companions');
        }, 2000);
    } else {
        console.log('No destinations selected, showing alert');
        showCustomAlert('Please select at least one destination');
    }
}

/** Test function for destination selection - can be called from browser console */
function testDestinationSelection() {
    console.log('=== TESTING DESTINATION SELECTION ===');
    console.log('Current selections:', aiPlanningData.selectedDestinations);
    
    // Test selecting a destination
    if (!aiPlanningData.selectedDestinations.includes('wadi-shab')) {
        aiPlanningData.selectedDestinations.push('wadi-shab');
        console.log('Added wadi-shab to selections');
    } else {
        aiPlanningData.selectedDestinations = aiPlanningData.selectedDestinations.filter(dest => dest !== 'wadi-shab');
        console.log('Removed wadi-shab from selections');
    }
    
    updateDestinationSelectionUI();
    console.log('Updated selections:', aiPlanningData.selectedDestinations);
}

// --- Culture Page Functions ---

/** Open culture section */
function openCultureSection(section) {
    console.log('Opening culture section:', section);
    
    // For now, show an alert with the section name
    // In a real implementation, this would navigate to detailed pages
    const sectionNames = {
        'foods': 'Traditional Foods',
        'heritage': 'Heritage Sites', 
        'customs': 'Customs & Traditions',
        'arts': 'Arts and Handicrafts'
    };
    
    const sectionName = sectionNames[section] || section;
    showCustomAlert(`Opening ${sectionName} section. This would show detailed information about Omani ${sectionName.toLowerCase()}.`);
    
    // In a real implementation, you might navigate to specific pages:
    // renderPage(`culture-${section}`);
}


/** Handles destination selection and navigates to trip dates page. */
function selectDestination(destinationKey) {
    selectedDestination = destinationKey;
    renderPage('trip-dates');
    // Update destination title after page loads
    setTimeout(() => {
        const destinationTitle = document.getElementById('destinationTitle');
        if (destinationTitle) {
            const destinationName = getDestinationName(destinationKey);
            destinationTitle.textContent = `Your trip to ${destinationName}`;
        }
    }, 100);
}

/** Continues to next step after selecting dates. */
function continueToNextStep() {
    renderPage('travel-companions');
}

/** Calculates and displays trip duration. */
function calculateTripDuration() {
    const arrivalDate = document.getElementById('arrivalDate').value;
    const departureDate = document.getElementById('departureDate').value;
    const durationElement = document.getElementById('tripDuration');
    
    if (arrivalDate && departureDate) {
        const arrival = new Date(arrivalDate);
        const departure = new Date(departureDate);
        
        if (departure > arrival) {
            const timeDiff = departure.getTime() - arrival.getTime();
            const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
            durationElement.textContent = `You will stay for ${daysDiff} day${daysDiff !== 1 ? 's' : ''}`;
            durationElement.classList.remove('hidden');
        } else {
            durationElement.textContent = 'Please select a departure date after arrival date';
            durationElement.classList.remove('hidden');
        }
    } else {
        durationElement.classList.add('hidden');
    }
}

/** Gets the destination name for display. */
function getDestinationName(key) {
    const destinations = {
        'wadi-shab': 'Wadi Shab',
        'jabal-akhdar': 'Jabal Akhdar',
        'sur': 'Sur',
        'musandam': 'Musandam',
        'nizwa': 'Nizwa',
        'salalah': 'Salalah',
        'wahiba-sands': 'Wahiba Sands',
        'hoota-cave': 'Al Hoota Cave',
        'ras-al-jinz': 'Ras Al Jinz'
    };
    return destinations[key] || 'Selected Destination';
}

/** Handles travel companion selection. */
function selectCompanion(companionType) {
    selectedCompanion = companionType;
    
    // Update visual selection
    document.querySelectorAll('.companion-option').forEach(option => {
        option.classList.remove('selected');
    });
    document.querySelector(`[data-companion="${companionType}"]`).classList.add('selected');
    
    // Show children question if family is selected
    if (companionType === 'family') {
        setTimeout(() => {
            const childrenQuestion = document.getElementById('childrenQuestion');
            if (childrenQuestion) {
                childrenQuestion.classList.remove('hidden');
                childrenQuestion.style.animation = 'fadeInDown 0.3s ease-out';
            }
        }, 200);
    } else {
        // Hide children question if not family
        const childrenQuestion = document.getElementById('childrenQuestion');
        if (childrenQuestion) {
            childrenQuestion.classList.add('hidden');
        }
        hasChildren = null; // Reset children selection
    }
}

/** Handles children selection. */
function selectChildren(hasChildrenValue) {
    hasChildren = hasChildrenValue;
    
    // Update visual selection
    document.querySelectorAll('.children-option').forEach(option => {
        option.classList.remove('selected');
    });
    document.querySelector(`[data-children="${hasChildrenValue}"]`).classList.add('selected');
}

/** Continues to next step after selecting companions. */
function continueFromCompanions() {
    if (!selectedCompanion) {
        showCustomAlert('Please select who you are traveling with.');
        return;
    }
    
    if (selectedCompanion === 'family' && hasChildren === null) {
        showCustomAlert('Please let us know if you are traveling with children.');
        return;
    }
    
    renderPage('travel-preferences');
    // Update preferences based on companion type
    setTimeout(() => {
        updatePreferencesForCompanionType();
    }, 100);
}

/** Updates preferences display based on companion type. */
function updatePreferencesForCompanionType() {
    const preferencesContainer = document.getElementById('preferencesContainer');
    if (!preferencesContainer) return;
    
    let preferences = [];
    
    if (selectedCompanion === 'family') {
        if (hasChildren) {
            preferences = [
                { id: 'playgrounds', icon: 'play', title: 'Playgrounds', color: 'bg-yellow-100 text-yellow-600' },
                { id: 'animal-parks', icon: 'zoo', title: 'Animal Parks', color: 'bg-green-100 text-green-600' },
                { id: 'interactive-museums', icon: 'microscope', title: 'Interactive Museums', color: 'bg-blue-100 text-blue-600' },
                { id: 'entertainment-parks', icon: 'ticket', title: 'Entertainment Parks', color: 'bg-purple-100 text-purple-600' },
                { id: 'family-activities', icon: 'users', title: 'Family Activities', color: 'bg-pink-100 text-pink-600' },
                { id: 'cultural-sites', icon: 'landmark', title: 'Cultural Sites', color: 'bg-orange-100 text-orange-600' }
            ];
        } else {
            preferences = [
                { id: 'cultural-sites', icon: 'landmark', title: 'Cultural & Heritage', color: 'bg-orange-100 text-orange-600' },
                { id: 'entertainment-parks', icon: 'ticket', title: 'Entertainment Parks', color: 'bg-purple-100 text-purple-600' },
                { id: 'family-activities', icon: 'users', title: 'Family Activities', color: 'bg-pink-100 text-pink-600' },
                { id: 'museums', icon: 'book-open', title: 'Museums', color: 'bg-blue-100 text-blue-600' },
                { id: 'nature-trips', icon: 'tree-pine', title: 'Nature Trips', color: 'bg-green-100 text-green-600' }
            ];
        }
    } else if (selectedCompanion === 'partner') {
        preferences = [
            { id: 'romantic-dinners', icon: 'heart', title: 'Romantic Dinners', color: 'bg-pink-100 text-pink-600' },
            { id: 'luxury-hotels', icon: 'star', title: 'Luxury Hotels', color: 'bg-yellow-100 text-yellow-600' },
            { id: 'scenic-views', icon: 'mountain', title: 'Scenic Views', color: 'bg-blue-100 text-blue-600' },
            { id: 'relaxation-spots', icon: 'spa', title: 'Relaxation Spots', color: 'bg-green-100 text-green-600' },
            { id: 'beach-walks', icon: 'waves', title: 'Beach Walks', color: 'bg-cyan-100 text-cyan-600' }
        ];
    } else if (selectedCompanion === 'friend') {
        preferences = [
            { id: 'adventure-sports', icon: 'zap', title: 'Adventure & Sports', color: 'bg-red-100 text-red-600' },
            { id: 'hiking', icon: 'mountain', title: 'Hiking', color: 'bg-green-100 text-green-600' },
            { id: 'local-cafes', icon: 'coffee', title: 'Local Cafes', color: 'bg-amber-100 text-amber-600' },
            { id: 'night-activities', icon: 'moon', title: 'Night Activities', color: 'bg-purple-100 text-purple-600' },
            { id: 'fun-challenges', icon: 'target', title: 'Fun Challenges', color: 'bg-orange-100 text-orange-600' }
        ];
    } else { // alone
        preferences = [
            { id: 'meditation-spots', icon: 'flower', title: 'Meditation Spots', color: 'bg-green-100 text-green-600' },
            { id: 'historical-places', icon: 'castle', title: 'Historical Places', color: 'bg-gray-100 text-gray-600' },
            { id: 'photography-locations', icon: 'camera', title: 'Photography Spots', color: 'bg-blue-100 text-blue-600' },
            { id: 'guided-tours', icon: 'compass', title: 'Guided Tours', color: 'bg-purple-100 text-purple-600' },
            { id: 'nature-exploration', icon: 'tree-pine', title: 'Nature Exploration', color: 'bg-emerald-100 text-emerald-600' }
        ];
    }
    
    // Clear existing preferences
    preferencesContainer.innerHTML = '';
    selectedPreferences = [];
    
    // Add preference bubbles
    preferences.forEach(pref => {
        const bubble = document.createElement('div');
        bubble.className = `preference-bubble ${pref.color} rounded-full p-4 text-center cursor-pointer transition-all duration-300 hover:scale-110 hover:shadow-lg`;
        bubble.setAttribute('data-preference', pref.id);
        bubble.onclick = () => togglePreference(pref.id);
        
        bubble.innerHTML = `
            <div class="w-8 h-8 mx-auto mb-2">
                <i data-lucide="${pref.icon}" class="w-8 h-8"></i>
            </div>
            <div class="text-xs font-semibold">${pref.title}</div>
        `;
        
        preferencesContainer.appendChild(bubble);
    });
    
    // Re-initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

/** Toggles preference selection. */
function togglePreference(preferenceId) {
    const bubble = document.querySelector(`[data-preference="${preferenceId}"]`);
    if (!bubble) return;
    
    if (selectedPreferences.includes(preferenceId)) {
        // Remove from selection
        selectedPreferences = selectedPreferences.filter(id => id !== preferenceId);
        bubble.classList.remove('selected');
        bubble.style.transform = 'scale(1)';
    } else {
        // Add to selection
        selectedPreferences.push(preferenceId);
        bubble.classList.add('selected');
        bubble.style.transform = 'scale(1.1)';
    }
    
    // Update selection summary
    updateSelectionSummary();
}

/** Updates the selection summary display. */
function updateSelectionSummary() {
    const summary = document.getElementById('selectionSummary');
    const count = document.getElementById('selectedCount');
    
    if (selectedPreferences.length > 0) {
        summary.classList.remove('hidden');
        count.textContent = selectedPreferences.length;
    } else {
        summary.classList.add('hidden');
    }
}

/** Continues to next step after selecting preferences. */
function continueFromPreferences() {
    if (selectedPreferences.length === 0) {
        showCustomAlert('Please select at least one activity preference.');
        return;
    }
    
    renderPage('trip-loading');
    // Auto-transition to confirmation after 4 seconds
    setTimeout(() => {
        renderPage('trip-confirmation');
    }, 4000);
}

/** Returns to home page from confirmation. */
function backToHome() {
    renderPage('home');
}

/** Views the generated trip (placeholder). */
function viewTrip() {
    showCustomAlert('Trip viewing feature coming soon! You\'ll be able to view your personalized itinerary, make changes, and share it with your travel companions.');
}

/** Renders a message bubble in the chat window. */
function displayMessage(text, isUser = false) {
    const chatMessages = document.getElementById('chat-messages');
    const messageContainer = document.createElement('div');
    messageContainer.className = `flex ${isUser ? 'justify-end' : 'justify-start'} message-enter`;
    
    // Add animation after a brief delay
    setTimeout(() => {
        messageContainer.classList.add('message-enter-active');
    }, 50);

    const messageBubble = document.createElement('div');
    messageBubble.className = `p-3 rounded-xl text-sm max-w-xs ${
        isUser 
        ? 'bg-marsa-accent text-white rounded-br-none' 
        : 'bg-marsa-secondary/50 text-marsa-dark rounded-bl-none'
    }`;
    
    messageBubble.innerText = text;
    messageContainer.appendChild(messageBubble);
    chatMessages.appendChild(messageContainer);
    chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll
}

/** Sends the message to the Gemini API with exponential backoff. */
async function sendMessage() {
    const inputElement = document.getElementById('chat-input');
    const userQuery = inputElement.value.trim();
    if (!userQuery) return;

    displayMessage(userQuery, true);
    inputElement.value = '';
    
    const loadingElement = document.getElementById('chat-loading');
    loadingElement.classList.remove('hidden');

    const systemPrompt = `Act as 'Marsa AI', an expert Omani culture and tourism guide. Respond in the language code: ${appState.selectedLanguage}. Provide helpful, enthusiastic, and brief responses focused on Oman. Use modern, friendly language.`;
    
    const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        tools: [{ "google_search": {} }],
        systemInstruction: {
            parts: [{ text: systemPrompt }]
        },
    };

    const maxRetries = 5;
    let retryDelay = 1000; // 1 second
    
    for (let i = 0; i < maxRetries; i++) {
        try {
            const response = await fetch(`${appState.apiUrl}?key=${appState.apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            const candidate = result.candidates?.[0];
            let aiResponseText = translations[appState.selectedLanguage]?.['chatbot_error'] || "Sorry, I ran into an issue finding that information.";

            if (candidate && candidate.content?.parts?.[0]?.text) {
                aiResponseText = candidate.content.parts[0].text;
            }

            loadingElement.classList.add('hidden');
            displayMessage(aiResponseText, false);
            return; // Exit loop on success

        } catch (error) {
            console.error("Marsa AI API Error (Retrying...):", error);
            if (i < maxRetries - 1) {
                await new Promise(resolve => setTimeout(resolve, retryDelay));
                retryDelay *= 2; // Exponential backoff
            } else {
                // Final failure after all retries
                loadingElement.classList.add('hidden');
                displayMessage(translations[appState.selectedLanguage]?.['chatbot_error_retry'] || "I'm having trouble connecting right now. Please try again later.", false);
            }
        }
    }
}

// --- Utility Functions ---

/**
 * Adds smooth scroll behavior to elements
 */
function addSmoothScroll() {
    document.documentElement.style.scrollBehavior = 'smooth';
}

/**
 * Adds loading states to buttons and forms
 */
function addLoadingStates() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.type === 'submit' || this.onclick) {
                this.classList.add('opacity-75', 'cursor-not-allowed');
                setTimeout(() => {
                    this.classList.remove('opacity-75', 'cursor-not-allowed');
                }, 1000);
            }
        });
    });
}

/**
 * Adds keyboard navigation support
 */
function addKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // ESC key closes modals
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('[id$="-modal"]');
            modals.forEach(modal => {
                if (!modal.classList.contains('hidden')) {
                    modal.classList.add('hidden');
                }
            });
        }
        
        // Enter key in search triggers search
        if (e.key === 'Enter' && e.target.matches('input[type="text"]')) {
            const searchInput = document.querySelector('input[data-translate-key="search_placeholder"]');
            if (e.target === searchInput) {
                showCustomAlert('Search functionality coming soon!');
            }
        }
    });
}

// --- Hover to Scroll Functionality (Disabled) ---
function addHoverScrollToSuggestions() {
    // Hover-to-scroll functionality has been disabled
    // Only button controls are used for scrolling
    return;
}

// --- Scroll Buttons Functionality ---
function scrollSuggestions(direction) {
    const container = document.getElementById('suggestions-container');
    if (!container) {
        console.log('Container not found');
        return;
    }
    
    console.log('Scrolling', direction, 'from position', container.scrollLeft);
    
    // Calculate scroll amount based on card width
    const cardWidth = 272; // 256px (w-64) + 16px (space-x-4)
    const currentScroll = container.scrollLeft;
    const isRTL = document.body.getAttribute('dir') === 'rtl';
    
    // Add visual feedback to buttons
    const leftBtn = document.getElementById('scroll-left-btn');
    const rightBtn = document.getElementById('scroll-right-btn');
    
    if (direction === 'left') {
        leftBtn.classList.add('active');
        setTimeout(() => leftBtn.classList.remove('active'), 300);
    } else {
        rightBtn.classList.add('active');
        setTimeout(() => rightBtn.classList.remove('active'), 300);
    }
    
    let newScrollPosition;
    
    // Handle RTL navigation logic
    if (isRTL) {
        // In RTL, left button should scroll right, right button should scroll left
        if (direction === 'left') {
            newScrollPosition = Math.min(container.scrollWidth - container.clientWidth, currentScroll + cardWidth);
        } else {
            newScrollPosition = Math.max(0, currentScroll - cardWidth);
        }
    } else {
        // Normal LTR navigation
        if (direction === 'left') {
            newScrollPosition = Math.max(0, currentScroll - cardWidth);
        } else {
            newScrollPosition = Math.min(container.scrollWidth - container.clientWidth, currentScroll + cardWidth);
        }
    }
    
    // Disable buttons during scroll to prevent multiple clicks
    leftBtn.disabled = true;
    rightBtn.disabled = true;
    
    // Add smooth transition effect with slower speed
    container.style.scrollBehavior = 'smooth';
    
    // Use requestAnimationFrame for smoother scrolling
    let startTime = null;
    const duration = 800; // Slower scroll duration
    
    function animateScroll(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        
        // Easing function for smooth deceleration
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        const currentPosition = currentScroll + (newScrollPosition - currentScroll) * easeOutCubic;
        
        container.scrollLeft = currentPosition;
        
        if (progress < 1) {
            requestAnimationFrame(animateScroll);
        } else {
            // Re-enable buttons after scroll completes
            leftBtn.disabled = false;
            rightBtn.disabled = false;
            updateScrollButtonStates();
            console.log('Scroll completed to position', container.scrollLeft);
        }
    }
    
    // Fallback: Use native smooth scroll if requestAnimationFrame fails
    try {
        requestAnimationFrame(animateScroll);
    } catch (error) {
        console.log('Using fallback scroll method');
        container.scrollTo({
            left: newScrollPosition,
            behavior: 'smooth'
        });
        
        // Re-enable buttons after fallback scroll
        setTimeout(() => {
            leftBtn.disabled = false;
            rightBtn.disabled = false;
            updateScrollButtonStates();
        }, 800);
    }
    
    // Add fade effect to cards during transition
    const cards = container.querySelectorAll('.flex-shrink-0');
    cards.forEach((card, index) => {
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '0.8';
        setTimeout(() => {
            card.style.opacity = '1';
        }, 200);
    });
    
    // Update button states
    updateScrollButtonStates();
}

function updateScrollButtonStates() {
    const container = document.getElementById('suggestions-container');
    const leftBtn = document.getElementById('scroll-left-btn');
    const rightBtn = document.getElementById('scroll-right-btn');
    
    if (!container || !leftBtn || !rightBtn) return;
    
    const isRTL = document.body.getAttribute('dir') === 'rtl';
    const isAtStart = container.scrollLeft <= 5; // Small tolerance for floating point
    const isAtEnd = container.scrollLeft >= (container.scrollWidth - container.clientWidth - 5);
    
    // Don't update if buttons are disabled during scroll
    if (leftBtn.disabled || rightBtn.disabled) return;
    
    // In RTL, the logic is reversed for button states
    if (isRTL) {
        // In RTL, left button scrolls right, right button scrolls left
        // Update left button (scrolls right in RTL)
        if (isAtEnd) {
            leftBtn.disabled = true;
            leftBtn.classList.add('opacity-50', 'cursor-not-allowed');
            leftBtn.classList.remove('hover:bg-marsa-primary/90', 'hover:scale-110');
        } else {
            leftBtn.disabled = false;
            leftBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            leftBtn.classList.add('hover:bg-marsa-primary/90', 'hover:scale-110');
        }
        
        // Update right button (scrolls left in RTL)
        if (isAtStart) {
            rightBtn.disabled = true;
            rightBtn.classList.add('opacity-50', 'cursor-not-allowed');
            rightBtn.classList.remove('hover:bg-marsa-primary/90', 'hover:scale-110');
        } else {
            rightBtn.disabled = false;
            rightBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            rightBtn.classList.add('hover:bg-marsa-primary/90', 'hover:scale-110');
        }
    } else {
        // Normal LTR logic
        // Update left button
        if (isAtStart) {
            leftBtn.disabled = true;
            leftBtn.classList.add('opacity-50', 'cursor-not-allowed');
            leftBtn.classList.remove('hover:bg-marsa-primary/90', 'hover:scale-110');
        } else {
            leftBtn.disabled = false;
            leftBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            leftBtn.classList.add('hover:bg-marsa-primary/90', 'hover:scale-110');
        }
        
        // Update right button
        if (isAtEnd) {
            rightBtn.disabled = true;
            rightBtn.classList.add('opacity-50', 'cursor-not-allowed');
            rightBtn.classList.remove('hover:bg-marsa-primary/90', 'hover:scale-110');
        } else {
            rightBtn.disabled = false;
            rightBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            rightBtn.classList.add('hover:bg-marsa-primary/90', 'hover:scale-110');
        }
    }
}

function addScrollButtonListeners() {
    const container = document.getElementById('suggestions-container');
    if (!container) return;
    
    // Add scroll event listener to update button states
    container.addEventListener('scroll', updateScrollButtonStates);
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            scrollSuggestions('left');
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            scrollSuggestions('right');
        }
    });
    
    // Add touch/swipe support for mobile
    let startX = 0;
    let startY = 0;
    let isScrolling = false;
    
    container.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isScrolling = false;
    });
    
    container.addEventListener('touchmove', function(e) {
        if (!isScrolling) {
            const deltaX = Math.abs(e.touches[0].clientX - startX);
            const deltaY = Math.abs(e.touches[0].clientY - startY);
            isScrolling = deltaX > deltaY;
        }
    });
    
    container.addEventListener('touchend', function(e) {
        if (isScrolling) {
            const endX = e.changedTouches[0].clientX;
            const deltaX = endX - startX;
            const threshold = 50; // Minimum swipe distance
            
            if (Math.abs(deltaX) > threshold) {
                if (deltaX > 0) {
                    scrollSuggestions('left');
                } else {
                    scrollSuggestions('right');
                }
            }
        }
    });
    
    // Initialize button states
    updateScrollButtonStates();
}

// Initialize enhanced navigation features
function initializeEnhancedNavigation() {
    const container = document.getElementById('suggestions-container');
    if (!container) return;
    
    // Add auto-scroll functionality (optional)
    let autoScrollInterval = null;
    
    // Auto-scroll function (can be enabled/disabled)
    function startAutoScroll() {
        if (autoScrollInterval) return;
        
        autoScrollInterval = setInterval(() => {
            const isRTL = document.body.getAttribute('dir') === 'rtl';
            const isAtEnd = container.scrollLeft >= (container.scrollWidth - container.clientWidth);
            const isAtStart = container.scrollLeft <= 0;
            
            if (isRTL) {
                if (isAtStart) {
                    scrollSuggestions('left');
                } else {
                    scrollSuggestions('right');
                }
            } else {
                if (isAtEnd) {
                    scrollSuggestions('left');
                } else {
                    scrollSuggestions('right');
                }
            }
        }, 5000); // Auto-scroll every 5 seconds
    }
    
    function stopAutoScroll() {
        if (autoScrollInterval) {
            clearInterval(autoScrollInterval);
            autoScrollInterval = null;
        }
    }
    
    // Pause auto-scroll on hover
    container.addEventListener('mouseenter', stopAutoScroll);
    container.addEventListener('mouseleave', startAutoScroll);
    
    // Pause auto-scroll on touch
    container.addEventListener('touchstart', stopAutoScroll);
    container.addEventListener('touchend', () => {
        setTimeout(startAutoScroll, 2000); // Resume after 2 seconds
    });
    
    // Start auto-scroll initially (disabled for manual control)
    // startAutoScroll();
}

// --- Filter System ---
let currentFilters = {
    destination: [],
    activity: [],
    category: [],
    price: null,
    dateRange: { start: null, end: null }
};

let selectedDestination = null;
let selectedCompanion = null;
let hasChildren = null;
let selectedPreferences = [];

function showFilterDropdown() {
    const dropdown = document.getElementById('filterDropdown');
    if (dropdown) {
        dropdown.classList.remove('hidden');
        dropdown.style.animation = 'fadeInDown 0.3s ease-out';
    }
}

function hideFilterDropdown() {
    setTimeout(() => {
        const dropdown = document.getElementById('filterDropdown');
        if (dropdown) {
            dropdown.classList.add('hidden');
        }
    }, 150);
}

function toggleFilterDropdown() {
    const dropdown = document.getElementById('filterDropdown');
    if (dropdown) {
        if (dropdown.classList.contains('hidden')) {
            showFilterDropdown();
        } else {
            hideFilterDropdown();
        }
    }
}

function clearAllFilters() {
    document.querySelectorAll('.filter-checkbox').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    document.querySelectorAll('.filter-radio').forEach(radio => {
        radio.checked = false;
    });
    
    document.getElementById('startDate').value = '';
    document.getElementById('endDate').value = '';
    
    currentFilters = {
        destination: [],
        activity: [],
        category: [],
        price: null,
        dateRange: { start: null, end: null }
    };
    
    document.getElementById('searchInput').value = '';
    applyFilters();
}

function applyFilters() {
    const checkboxes = document.querySelectorAll('.filter-checkbox:checked');
    const radios = document.querySelectorAll('.filter-radio:checked');
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    currentFilters = {
        destination: [],
        activity: [],
        category: [],
        price: null,
        dateRange: { start: startDate, end: endDate }
    };
    
    checkboxes.forEach(checkbox => {
        const filterType = checkbox.getAttribute('data-filter');
        const filterValue = checkbox.getAttribute('data-value');
        
        if (currentFilters[filterType]) {
            currentFilters[filterType].push(filterValue);
        }
    });
    
    radios.forEach(radio => {
        const filterType = radio.getAttribute('data-filter');
        const filterValue = radio.getAttribute('data-value');
        currentFilters[filterType] = filterValue;
    });
    
    performFilteredSearch();
    hideFilterDropdown();
    showCustomAlert('Filters applied successfully!');
}

function performFilteredSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const suggestionsContainer = document.getElementById('suggestions-container');
    
    const allSuggestions = [
        { 
            title: "Sultan Qaboos Grand Mosque", 
            category: "Religious Sites", 
            destination: "muscat", 
            activity: "culture", 
            price: "free",
            description: "One of the most beautiful mosques in the world"
        },
        { 
            title: "Mutrah Souq", 
            category: "Souqs & Markets", 
            destination: "muscat", 
            activity: "culture", 
            price: "low",
            description: "Traditional market with local crafts and spices"
        },
        { 
            title: "Wadi Shab", 
            category: "Nature & Wildlife", 
            destination: "sur", 
            activity: "adventure", 
            price: "free",
            description: "Beautiful wadi with natural pools and waterfalls"
        },
        { 
            title: "Nizwa Fort", 
            category: "Historical Sites", 
            destination: "nizwa", 
            activity: "culture", 
            price: "low",
            description: "Historic fort and traditional souq"
        },
        { 
            title: "Salalah Beaches", 
            category: "Beach & Coast", 
            destination: "salalah", 
            activity: "nature", 
            price: "free",
            description: "Pristine beaches during Khareef season"
        },
        { 
            title: "Royal Opera House", 
            category: "Culture & Heritage", 
            destination: "muscat", 
            activity: "culture", 
            price: "medium",
            description: "World-class performing arts venue"
        }
    ];
    
    let filteredSuggestions = allSuggestions.filter(suggestion => {
        const matchesSearch = !searchTerm || 
            suggestion.title.toLowerCase().includes(searchTerm) ||
            suggestion.description.toLowerCase().includes(searchTerm) ||
            suggestion.category.toLowerCase().includes(searchTerm);
        
        const matchesDestination = currentFilters.destination.length === 0 || 
            currentFilters.destination.includes(suggestion.destination);
        
        const matchesActivity = currentFilters.activity.length === 0 || 
            currentFilters.activity.includes(suggestion.activity);
        
        const matchesCategory = currentFilters.category.length === 0 || 
            currentFilters.category.some(cat => 
                suggestion.category.toLowerCase().includes(cat)
            );
        
        const matchesPrice = !currentFilters.price || 
            suggestion.price === currentFilters.price;
        
        return matchesSearch && matchesDestination && matchesActivity && 
               matchesCategory && matchesPrice;
    });
    
    displayFilteredResults(filteredSuggestions);
}

function displayFilteredResults(suggestions) {
    const suggestionsContainer = document.getElementById('suggestions-container');
    
    if (suggestions.length === 0) {
        suggestionsContainer.innerHTML = `
            <div class="text-center py-8">
                <i data-lucide="search-x" class="w-12 h-12 text-gray-400 mx-auto mb-4"></i>
                <p class="text-gray-500" data-translate-key="no_results">No results found. Try adjusting your filters.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }
    
    const suggestionsHTML = suggestions.map(suggestion => `
        <div class="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition duration-300 hover:scale-105 cursor-pointer" onclick="selectSuggestion('${suggestion.title}')">
            <div class="p-4">
                <div class="flex items-start justify-between">
                    <div class="flex-1">
                        <h3 class="font-semibold text-gray-800 mb-1">${suggestion.title}</h3>
                        <p class="text-sm text-gray-600 mb-2">${suggestion.description}</p>
                        <div class="flex items-center space-x-2">
                            <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-marsa-primary/10 text-marsa-primary">
                                ${suggestion.category}
                            </span>
                            <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                                ${suggestion.price === 'free' ? 'Free' : suggestion.price.charAt(0).toUpperCase() + suggestion.price.slice(1)}
                            </span>
                        </div>
                    </div>
                    <i data-lucide="arrow-right" class="w-5 h-5 text-gray-400"></i>
                </div>
            </div>
        </div>
    `).join('');
    
    suggestionsContainer.innerHTML = suggestionsHTML;
    lucide.createIcons();
}

function selectSuggestion(suggestionTitle) {
    showCustomAlert(`Selected: ${suggestionTitle}`);
}

        // Geological Modal Functions
        function showGeologicalModal(siteId) {
            const siteDetails = {
                'wadi-muaydin': {
                    title: 'Wadi Muaydin',
                    description: 'Wadi Muaydin features stunning rock formations and scenic views stretching through the Hajar Mountains.',
                    distance: 'Approximately 30 km from Nizwa',
                    travelTime: 'Around 40 minutes by car from Nizwa',
                    difficulty: 'Moderate — suitable for hiking enthusiasts with some steep paths',
                    bestTime: 'October to April',
                    imageGradient: 'from-amber-300 to-orange-400',
                    imageUrl: 'معيدن.png'
                },
                'jabal-akhdar': {
                    title: 'Jabal Akhdar',
                    description: 'The Green Mountain, known for its unique geological formations and ancient terraced agriculture. This mountain offers spectacular views, unique rock formations, and is famous for its geological composition and terraced farming systems.',
                    distance: '180 km from Muscat',
                    travelTime: '2.5 hours',
                    difficulty: 'Easy to Moderate',
                    bestTime: 'Year-round',
                    imageGradient: 'from-green-300 to-emerald-400',
                    imageUrl: null
                },
                'wadi-abyad': {
                    title: 'Wadi Al Abyad',
                    description: 'The White Wadi, famous for its limestone formations and unique geological features. This site provides excellent opportunities for geological research and exploration with its distinctive white limestone formations.',
                    distance: '120 km from Muscat',
                    travelTime: '2 hours',
                    difficulty: 'Easy',
                    bestTime: 'October to March',
                    imageGradient: 'from-blue-300 to-cyan-400',
                    imageUrl: null
                },
                'jabal-shams': {
                    title: 'Jabal Shams',
                    description: 'Oman\'s highest peak at 3,009 meters, offering breathtaking geological formations and panoramic views. The "Mountain of the Sun" provides spectacular geological formations and stunning landscape views.',
                    distance: '200 km from Muscat',
                    travelTime: '3 hours',
                    difficulty: 'Challenging',
                    bestTime: 'October to April',
                    imageGradient: 'from-red-300 to-pink-400',
                    imageUrl: null
                },
                'hoota-cave': {
                    title: 'Al Hoota Cave',
                    description: 'A magnificent limestone cave system with stunning stalactites and stalagmites formations. This underground geological wonder offers a unique experience with its spectacular cave formations.',
                    distance: '150 km from Muscat',
                    travelTime: '2 hours',
                    difficulty: 'Easy',
                    bestTime: 'Year-round',
                    imageGradient: 'from-purple-300 to-indigo-400',
                    imageUrl: null
                },
                'wadi-bani-khalid': {
                    title: 'Wadi Bani Khalid',
                    description: 'A beautiful wadi with natural pools and unique rock formations, perfect for geological study. This site features beautiful natural pools and unique rock formations in a refreshing natural environment.',
                    distance: '200 km from Muscat',
                    travelTime: '2.5 hours',
                    difficulty: 'Easy to Moderate',
                    bestTime: 'October to April',
                    imageGradient: 'from-teal-300 to-blue-400',
                    imageUrl: null
                }
            };

            const site = siteDetails[siteId];
            if (site) {
                // Update modal content
                document.getElementById('geological-modal-title').textContent = site.title;
                document.getElementById('geological-modal-description').textContent = site.description;
                document.getElementById('geological-modal-distance').textContent = site.distance;
                document.getElementById('geological-modal-travel-time').textContent = site.travelTime;
                document.getElementById('geological-modal-difficulty').textContent = site.difficulty;
                document.getElementById('geological-modal-best-time').textContent = site.bestTime;
                
                // Update modal image
                const modalImage = document.getElementById('geological-modal-image');
                if (site.imageUrl) {
                    modalImage.style.backgroundImage = `url('${site.imageUrl}')`;
                    modalImage.className = 'h-48 bg-cover bg-center flex items-center justify-center';
                } else {
                    modalImage.style.backgroundImage = '';
                    modalImage.className = `h-48 bg-gradient-to-br ${site.imageGradient} flex items-center justify-center`;
                }
                
                // Show modal
                const modal = document.getElementById('geological-modal');
                modal.classList.remove('hidden');
                modal.style.animation = 'fadeIn 0.3s ease-out';
            }
        }

        function hideGeologicalModal() {
            const modal = document.getElementById('geological-modal');
            modal.classList.add('hidden');
        }

        function navigateToSite() {
            showCustomAlert('Opening directions in your preferred maps application...');
            hideGeologicalModal();
        }

// VR Map Functions
let mapZoom = 1;
let mapPanX = 0;
let mapPanY = 0;
let mapRotateX = 8;
let mapRotateY = -2;
let mapRotateZ = 0;
let currentLocation = null;

// Location data for Oman tourist destinations
const locationData = {
    muscat: {
        name: 'Muscat',
        description: 'The capital city of Oman, known for its beautiful architecture, traditional souks, and stunning coastline.',
        coordinates: { lat: 23.5880, lng: 58.3829 },
        attractions: ['Sultan Qaboos Grand Mosque', 'Mutrah Souq', 'Al Jalali Fort', 'Royal Opera House']
    },
    salalah: {
        name: 'Salalah',
        description: 'A coastal city famous for its monsoon season (Khareef), frankincense heritage, and beautiful beaches.',
        coordinates: { lat: 17.0151, lng: 54.0924 },
        attractions: ['Al Baleed Archaeological Park', 'Wadi Darbat', 'Mughsail Beach', 'Frankincense Land Museum']
    },
    nizwa: {
        name: 'Nizwa',
        description: 'A historic city known for its ancient fort, traditional souq, and as the former capital of Oman.',
        coordinates: { lat: 22.9333, lng: 57.5333 },
        attractions: ['Nizwa Fort', 'Nizwa Souq', 'Jebel Akhdar', 'Bahla Fort']
    },
    sur: {
        name: 'Sur',
        description: 'A coastal city famous for traditional dhow shipbuilding and beautiful beaches.',
        coordinates: { lat: 22.5667, lng: 59.5167 },
        attractions: ['Sur Maritime Museum', 'Ras al Jinz Turtle Reserve', 'Ayjah Lighthouse', 'Dhow Building Yard']
    },
    'wadi-shab': {
        name: 'Wadi Shab',
        description: 'A stunning wadi with crystal-clear pools, waterfalls, and hidden caves perfect for adventure seekers.',
        coordinates: { lat: 22.8000, lng: 59.2000 },
        attractions: ['Wadi Shab Pools', 'Hidden Cave', 'Waterfall', 'Natural Springs']
    },
    sohar: {
        name: 'Sohar',
        description: 'A historic port city known for its ancient fort, traditional souq, and as the legendary home of Sinbad the Sailor.',
        coordinates: { lat: 24.3644, lng: 56.7468 },
        attractions: ['Sohar Fort', 'Sohar Souq', 'Sohar Port', 'Sohar Industrial Area']
    },
    dubai: {
        name: 'Dubai',
        description: 'A major city in the UAE known for its modern architecture, shopping malls, and luxury lifestyle.',
        coordinates: { lat: 25.2048, lng: 55.2708 },
        attractions: ['Burj Khalifa', 'Dubai Mall', 'Palm Jumeirah', 'Dubai Marina']
    },
    'al-ain': {
        name: 'Al Ain',
        description: 'A city in the UAE known for its oases, cultural heritage, and as the birthplace of Sheikh Zayed.',
        coordinates: { lat: 24.2075, lng: 55.7447 },
        attractions: ['Al Ain Oasis', 'Al Ain Museum', 'Jebel Hafeet', 'Al Ain Zoo']
    },
    'al-duqm': {
        name: 'Al Duqm',
        description: 'A coastal town in central Oman known for its port development and industrial zone.',
        coordinates: { lat: 19.6667, lng: 57.7000 },
        attractions: ['Duqm Port', 'Duqm Industrial Zone', 'Duqm Beach', 'Duqm Special Economic Zone']
    },
    thumrait: {
        name: 'Thumrait',
        description: 'An inland town in southern Oman known for its military base and desert location.',
        coordinates: { lat: 17.6667, lng: 54.0000 },
        attractions: ['Thumrait Air Base', 'Desert Landscapes', 'Traditional Architecture']
    },
    'al-mazyunah': {
        name: 'Al Mazyunah',
        description: 'A border town in southern Oman near the Yemen border.',
        coordinates: { lat: 17.0333, lng: 52.9333 },
        attractions: ['Border Crossing', 'Traditional Markets', 'Desert Views']
    },
    dalkut: {
        name: 'Dalkut',
        description: 'A coastal town in southwestern Oman known for its fishing community.',
        coordinates: { lat: 16.6667, lng: 53.0833 },
        attractions: ['Fishing Harbor', 'Coastal Views', 'Traditional Fishing']
    },
    jaalan: {
        name: 'Jaalan Bani Bu Ali',
        description: 'An eastern region in Oman known for its traditional architecture and cultural heritage.',
        coordinates: { lat: 22.5000, lng: 59.5000 },
        attractions: ['Traditional Forts', 'Cultural Heritage', 'Desert Landscapes']
    },
    'al-seeb': {
        name: 'Al Seeb',
        description: 'A coastal area near Muscat known for its beaches and modern development.',
        coordinates: { lat: 23.6667, lng: 58.1667 },
        attractions: ['Al Seeb Beach', 'Modern Shopping', 'Coastal Development']
    },
    taqah: {
        name: 'Wilayat Taqah',
        description: 'A coastal area near Salalah known for its traditional fishing and beautiful beaches.',
        coordinates: { lat: 17.0333, lng: 54.4000 },
        attractions: ['Taqah Beach', 'Traditional Fishing', 'Coastal Views']
    },
    ibri: {
        name: 'Ibri',
        description: 'A historic city in northern Oman known for its ancient forts and traditional architecture.',
        coordinates: { lat: 23.2254, lng: 56.5156 },
        attractions: ['Ibri Fort', 'Traditional Souq', 'Historic Architecture']
    },
    rustaq: {
        name: 'Rustaq',
        description: 'A historic city known for its ancient fort, hot springs, and traditional Omani architecture.',
        coordinates: { lat: 23.3908, lng: 57.4244 },
        attractions: ['Rustaq Fort', 'Hot Springs', 'Traditional Architecture']
    },
    fanja: {
        name: 'Fanja',
        description: 'A traditional Omani town known for its historic architecture and cultural heritage.',
        coordinates: { lat: 23.3333, lng: 57.5333 },
        attractions: ['Traditional Architecture', 'Cultural Heritage', 'Historic Sites']
    },
    samail: {
        name: 'Samail',
        description: 'A historic town in central Oman known for its traditional souq and ancient architecture.',
        coordinates: { lat: 23.3000, lng: 57.9833 },
        attractions: ['Samail Souq', 'Historic Architecture', 'Traditional Culture']
    },
    qurayyat: {
        name: 'Qurayyat',
        description: 'A coastal town in eastern Oman known for its fishing heritage and beautiful beaches.',
        coordinates: { lat: 22.6667, lng: 59.3667 },
        attractions: ['Fishing Heritage', 'Beautiful Beaches', 'Coastal Views']
    },
    qalhat: {
        name: 'Qalhat',
        description: 'A historic port city with ancient ruins and archaeological significance.',
        coordinates: { lat: 22.7000, lng: 59.3833 },
        attractions: ['Ancient Ruins', 'Historic Port', 'Archaeological Sites']
    }
};

function showVRMap() {
    const modal = document.getElementById('vr-map-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.style.animation = 'fadeIn 0.3s ease-out';
        resetMapView();
        
        // Update city labels based on current language
        updateCityLabels();
        
        // Initialize touch support after modal is shown
        setTimeout(() => {
            initializeTouchSupport();
        }, 100);
    }
}

function updateCityLabels() {
    const currentLang = appState.selectedLanguage || 'en';
    const isArabic = currentLang === 'ar';
    
    // Update all city labels
    const cityElements = document.querySelectorAll('[data-translate-key$="_ar"], [data-translate-key$="_en"]');
    cityElements.forEach(element => {
        const key = element.getAttribute('data-translate-key');
        const isArabicKey = key.endsWith('_ar');
        
        if (isArabic && isArabicKey) {
            element.style.display = 'block';
        } else if (!isArabic && !isArabicKey) {
            element.style.display = 'block';
        } else {
            element.style.display = 'none';
        }
    });
}

function hideVRMap() {
    const modal = document.getElementById('vr-map-modal');
    if (modal) {
        modal.classList.add('hidden');
        hideLocationInfo();
    }
}

function zoomIn() {
    mapZoom = Math.min(mapZoom * 1.2, 3);
    updateMapTransform();
    updateZoomDisplay();
}

function zoomOut() {
    mapZoom = Math.max(mapZoom / 1.2, 0.5);
    updateMapTransform();
    updateZoomDisplay();
}

function resetView() {
    mapZoom = 1;
    mapPanX = 0;
    mapPanY = 0;
    updateMapTransform();
    updateZoomDisplay();
}

function panMap(direction) {
    const panAmount = 50;
    switch(direction) {
        case 'up':
            mapPanY += panAmount;
                        break;
        case 'down':
            mapPanY -= panAmount;
                        break;
        case 'left':
            mapPanX += panAmount;
                        break;
        case 'right':
            mapPanX -= panAmount;
                        break;
                }
    updateMapTransform();
}

function updateMapTransform() {
    const map = document.getElementById('oman-map');
    if (map) {
        map.style.transform = `scale(${mapZoom}) translate(${mapPanX}px, ${mapPanY}px) rotateX(${mapRotateX}deg) rotateY(${mapRotateY}deg) rotateZ(${mapRotateZ}deg)`;
        map.style.transition = 'transform 0.3s ease-out';
    }
}

function updateZoomDisplay() {
    const zoomLevel = document.getElementById('zoom-level');
    if (zoomLevel) {
        zoomLevel.textContent = Math.round(mapZoom * 100) + '%';
    }
    
    const mapScale = document.getElementById('map-scale');
    if (mapScale) {
        const scale = Math.round(2000000 / mapZoom).toLocaleString();
        mapScale.textContent = `1:${scale}`;
    }
}

function showLocationInfo(locationKey) {
    const location = locationData[locationKey];
    if (!location) return;
    
    currentLocation = locationKey;
    const panel = document.getElementById('location-info-panel');
    const nameElement = document.getElementById('location-name');
    const descElement = document.getElementById('location-description');
    
    if (panel && nameElement && descElement) {
        nameElement.textContent = location.name;
        descElement.textContent = location.description;
        panel.classList.remove('hidden');
        panel.style.animation = 'slideUp 0.3s ease-out';
    }
}

function hideLocationInfo() {
    const panel = document.getElementById('location-info-panel');
    if (panel) {
        panel.classList.add('hidden');
        currentLocation = null;
    }
}

function getDirections() {
    if (currentLocation && locationData[currentLocation]) {
        const location = locationData[currentLocation];
        const coords = location.coordinates;
        const url = `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}`;
        window.open(url, '_blank');
    }
}

function viewPhotos() {
    if (currentLocation && locationData[currentLocation]) {
        const location = locationData[currentLocation];
        showCustomAlert(`Opening photo gallery for ${location.name}...`);
        // In a real implementation, this would open a photo gallery
    }
}

function resetMapView() {
    mapZoom = 1;
    mapPanX = 0;
    mapPanY = 0;
    mapRotateX = 8;
    mapRotateY = -2;
    mapRotateZ = 0;
    updateMapTransform();
    updateZoomDisplay();
}

function rotateMap(direction) {
    const rotationAmount = 15;
    switch(direction) {
        case 'up':
            mapRotateX = Math.max(-30, mapRotateX - rotationAmount);
            break;
        case 'down':
            mapRotateX = Math.min(30, mapRotateX + rotationAmount);
            break;
        case 'left':
            mapRotateY = Math.max(-30, mapRotateY - rotationAmount);
            break;
        case 'right':
            mapRotateY = Math.min(30, mapRotateY + rotationAmount);
            break;
    }
    updateMapTransform();
}

function resetRotation() {
    mapRotateX = 8;
    mapRotateY = -2;
    mapRotateZ = 0;
    updateMapTransform();
}

// Touch and gesture support for mobile devices
let touchStartDistance = 0;
let touchStartZoom = 1;
let touchStartX = 0;
let touchStartY = 0;
let isDragging = false;

function initializeTouchSupport() {
    const map = document.getElementById('oman-map');
    if (!map) return;
    
    // Touch events for panning and zooming
    map.addEventListener('touchstart', handleTouchStart, { passive: false });
    map.addEventListener('touchmove', handleTouchMove, { passive: false });
    map.addEventListener('touchend', handleTouchEnd, { passive: false });
    
    // Mouse wheel zoom
    map.addEventListener('wheel', handleWheel, { passive: false });
}

function handleTouchStart(e) {
    if (e.touches.length === 1) {
        // Single touch - start panning
        isDragging = true;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    } else if (e.touches.length === 2) {
        // Two touches - start pinch zoom
        isDragging = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        touchStartDistance = Math.sqrt(dx * dx + dy * dy);
        touchStartZoom = mapZoom;
    }
}

function handleTouchMove(e) {
    e.preventDefault();
    
    if (e.touches.length === 1 && isDragging) {
        // Single touch panning
        const deltaX = e.touches[0].clientX - touchStartX;
        const deltaY = e.touches[0].clientY - touchStartY;
        
        mapPanX += deltaX / mapZoom;
        mapPanY += deltaY / mapZoom;
        
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        
        updateMapTransform();
    } else if (e.touches.length === 2) {
        // Pinch zoom
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (touchStartDistance > 0) {
            const scale = distance / touchStartDistance;
            mapZoom = Math.max(0.5, Math.min(3, touchStartZoom * scale));
            updateMapTransform();
            updateZoomDisplay();
        }
    }
}

function handleTouchEnd(e) {
    isDragging = false;
    touchStartDistance = 0;
}

function handleWheel(e) {
    e.preventDefault();
    
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    mapZoom = Math.max(0.5, Math.min(3, mapZoom * delta));
    updateMapTransform();
    updateZoomDisplay();
}

// Performance optimization: Debounce map updates
let mapUpdateTimeout;
function updateMapTransform() {
    if (mapUpdateTimeout) {
        clearTimeout(mapUpdateTimeout);
    }
    
    mapUpdateTimeout = setTimeout(() => {
        const map = document.getElementById('oman-map');
        if (map) {
            map.style.transform = `scale(${mapZoom}) translate(${mapPanX}px, ${mapPanY}px)`;
        }
    }, 16); // ~60fps
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Populate navButtons object after DOM is loaded
    navButtons.home = document.getElementById('nav-home');
    navButtons.plan = document.getElementById('nav-plan');
    navButtons.culture = document.getElementById('nav-culture');
    navButtons.connect = document.getElementById('nav-connect');
    navButtons.profile = document.getElementById('nav-profile');

    // Initialize app
    renderPage('language');
    setProfileTab('bookings');
    
    // Initialize search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', performFilteredSearch);
    }
    
    // Add utility functions
    addSmoothScroll();
    addLoadingStates();
    addKeyboardNavigation();
    addHoverScrollToSuggestions();
    addScrollButtonListeners();
    
    // Initialize enhanced navigation
    initializeEnhancedNavigation();
    
    // Initialize AI planning dates page
    initializeAIPlanningDates();
    
    // Initial translation for the language selection screen itself
    translateApp(appState.selectedLanguage);
    
    // Add intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    document.querySelectorAll('.card, section').forEach(el => {
        observer.observe(el);
    });
    
    // Tour Guide Modal Event Listeners
    const closeTourGuideBtn = document.getElementById('close-tour-guide');
    if (closeTourGuideBtn) {
        closeTourGuideBtn.addEventListener('click', hideTourGuideModal);
    }
    
    // Close modal when clicking outside
    const tourGuideModal = document.getElementById('tour-guide-modal');
    if (tourGuideModal) {
        tourGuideModal.addEventListener('click', (e) => {
            if (e.target === tourGuideModal) {
                hideTourGuideModal();
            }
        });
    }
    
    console.log('Marsa App initialized successfully! 🏛️');
});

// AI Planning - Place Selection Functions
let selectedPlaces = new Set();

/**
 * Toggle place selection in AI planning
 * @param {string} placeId - The ID of the place to toggle
 */
function togglePlace(placeId) {
    const placeCard = document.querySelector(`[onclick="togglePlace('${placeId}')"]`);
    const checkIcon = placeCard.querySelector('i[data-lucide="check"]');
    const selectionIndicator = placeCard.querySelector('.selection-indicator');
    
    if (selectedPlaces.has(placeId)) {
        // Deselect the place
        selectedPlaces.delete(placeId);
        placeCard.classList.remove('selected');
    } else {
        // Select the place
        selectedPlaces.add(placeId);
        placeCard.classList.add('selected');
    }
    
    // Update selected count
    updateSelectedPlacesCount();
}

/**
 * Update the selected places count display
 */
function updateSelectedPlacesCount() {
    const countElement = document.getElementById('ai-selected-count');
    if (countElement) {
        countElement.textContent = selectedPlaces.size;
    }
}

/**
 * Clear all place selections
 */
function clearAllPlaceSelections() {
    selectedPlaces.clear();
    
    // Reset all place cards
    const placeCards = document.querySelectorAll('.place-card');
    placeCards.forEach(card => {
        card.classList.remove('selected');
    });
    
    updateSelectedPlacesCount();
}

/**
 * Continue to next step in AI planning
 */
function continueAIPlanningToNextStep() {
    if (selectedPlaces.size === 0) {
        showCustomAlert('Please select at least one destination');
        return;
    }
    
    // Save selected places to app state
    appState.aiPlanningData = appState.aiPlanningData || {};
    appState.aiPlanningData.selectedPlaces = Array.from(selectedPlaces);
    
    // Navigate to next step (travel companion selection)
    renderPage('ai-planning-companion');
}

/**
 * Initialize the community page
 */
function initializeCommunityPage() {
    console.log('Initializing Community Page');
    
    // Add event listeners for interaction buttons
    const likeButtons = document.querySelectorAll('.community-post button[data-action="like"]');
    const commentButtons = document.querySelectorAll('.community-post button[data-action="comment"]');
    const shareButtons = document.querySelectorAll('.community-post button[data-action="share"]');
    
    // Like functionality
    likeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            handleLike(button);
        });
    });
    
    // Comment functionality
    commentButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            handleComment(button);
        });
    });
    
    // Share functionality
    shareButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            handleShare(button);
        });
    });
    
    // Add post button
    const addPostBtn = document.querySelector('button[data-action="add-post"]');
    if (addPostBtn) {
        addPostBtn.addEventListener('click', handleAddPost);
    }
    
    // Bottom navigation
    const navButtons = document.querySelectorAll('nav button');
    navButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const icon = button.querySelector('i');
            if (icon) {
                const iconName = icon.getAttribute('data-lucide');
                handleNavigation(iconName);
            }
        });
    });
}

/**
 * Handle like button click
 */
function handleLike(button) {
    const heartIcon = button.querySelector('i[data-lucide="heart"]');
    const countSpan = button.querySelector('span');
    
    if (heartIcon && countSpan) {
        const isLiked = heartIcon.classList.contains('text-red-500');
        const currentCount = parseInt(countSpan.textContent) || 0;
        
        if (isLiked) {
            // Unlike
            heartIcon.classList.remove('text-red-500');
            heartIcon.classList.add('text-olive-600');
            countSpan.textContent = currentCount - 1;
        } else {
            // Like
            heartIcon.classList.remove('text-olive-600');
            heartIcon.classList.add('text-red-500');
            countSpan.textContent = currentCount + 1;
            
            // Add pulse animation
            heartIcon.style.animation = 'pulse 0.3s ease-in-out';
            setTimeout(() => {
                heartIcon.style.animation = '';
            }, 300);
        }
    }
}

/**
 * Handle comment button click
 */
function handleComment(button) {
    const commentIcon = button.querySelector('i[data-lucide="message-circle"]');
    const countSpan = button.querySelector('span');
    
    if (commentIcon && countSpan) {
        // Add pulse animation
        commentIcon.style.animation = 'pulse 0.3s ease-in-out';
        setTimeout(() => {
            commentIcon.style.animation = '';
        }, 300);
        
        // In a real app, this would open a comments modal
        showCustomAlert('Comments feature coming soon! This would open a comments section for this post.');
    }
}

/**
 * Handle share button click
 */
function handleShare(button) {
    const shareIcon = button.querySelector('i[data-lucide="share"]');
    
    if (shareIcon) {
        // Add pulse animation
        shareIcon.style.animation = 'pulse 0.3s ease-in-out';
        setTimeout(() => {
            shareIcon.style.animation = '';
        }, 300);
        
        // In a real app, this would open a share menu
        showCustomAlert('Share feature coming soon! This would open sharing options for this post.');
    }
}

/**
 * Handle add post button click
 */
function handleAddPost() {
    showCustomAlert('Add Post feature coming soon! This would open a post creation form.');
}

/**
 * Handle navigation button clicks
 */
function handleNavigation(iconName) {
    switch(iconName) {
        case 'home':
            renderPage('home');
            break;
        case 'compass':
            renderPage('plan');
            break;
        case 'users':
            // Already on community page
            break;
        case 'user':
            renderPage('profile');
            break;
    }
}

