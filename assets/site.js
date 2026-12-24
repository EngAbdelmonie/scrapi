      (function(){
        "use strict";
        /* إعدادات التواصل — يملؤها المالك عند الإطلاق: رقم واتساب بصيغة دولية بلا + (مثال: 9665xxxxxxxx) وبريد رسمي.
           طالما هي فارغة تظهر فقط أزرار النسخ والتنزيل، ولا تظهر أزرار الإرسال. */
        var CONFIG = { WHATSAPP: '201156307605', EMAIL: '' };
        function sendActions(containerId, text, filename){
          var c = document.getElementById(containerId);
          if(!c) return;
          c.innerHTML = '';
          function mk(label, cls){
            var a = document.createElement('a');
            a.className = 'btn ' + cls + ' btn-sm'; a.textContent = label; a.target = '_blank'; a.rel = 'noopener';
            return a;
          }
          if(CONFIG.WHATSAPP){
            var wa = mk('إرسال عبر واتساب', 'btn-green');
            wa.href = 'https://wa.me/' + CONFIG.WHATSAPP + '?text=' + encodeURIComponent(text);
            c.appendChild(wa);
          }
          if(CONFIG.EMAIL){
            var em = mk('إرسال بالبريد', 'btn-ghost');
            em.href = 'mailto:' + CONFIG.EMAIL + '?subject=' + encodeURIComponent('طلب راكدلي Rakidly') + '&body=' + encodeURIComponent(text);
            c.appendChild(em);
          }
          var dl = document.createElement('button');
          dl.type = 'button'; dl.className = 'btn btn-ghost btn-sm'; dl.textContent = 'تنزيل الطلب (ملف نصي)';
          dl.addEventListener('click', function(){
            var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a'); a.href = url; a.download = filename;
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(function(){ URL.revokeObjectURL(url); }, 2000);
          });
          c.appendChild(dl);
        }
        var toastEl = document.getElementById('toast');
        var toastTimer = null;
        function toast(msg){
          toastEl.textContent = msg;
          toastEl.classList.add('show');
          clearTimeout(toastTimer);
          toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 3400);
        }
        function fmt(n){ return n.toLocaleString('en-US'); }
        function setFieldError(id, msg){
          var f = document.getElementById(id), e = document.getElementById(id + '-error');
          if(f) f.setAttribute('aria-invalid', msg ? 'true' : 'false');
          if(e){ e.textContent = msg || ''; e.hidden = !msg; }
          return f;
        }
        ['coName','fCompany','fCity','fCat','fPhone','fContact','fEmail'].forEach(function(id){
          var f = document.getElementById(id);
          if(f){ f.addEventListener('input', function(){ setFieldError(id, ''); });
                 f.addEventListener('change', function(){ setFieldError(id, ''); }); }
        });

        /* ---------- Mobile menu ---------- */
        var header = document.getElementById('siteHeader');
        var menuBtn = document.getElementById('menuBtn');
        function toggleMenu(){
          var open = header.classList.toggle('open');
          menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
          var mb = document.getElementById('moreBtn');
          if(mb) mb.setAttribute('aria-expanded', open ? 'true' : 'false');
          if(open) window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        menuBtn.addEventListener('click', toggleMenu);
        document.addEventListener('DOMContentLoaded', function(){
          var moreBtn = document.getElementById('moreBtn');
          if(moreBtn) moreBtn.addEventListener('click', toggleMenu);
        });
        document.addEventListener('keydown', function(e){
          if(e.key === 'Escape' && header.classList.contains('open')){
            header.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
            var mb = document.getElementById('moreBtn');
            if(mb) mb.setAttribute('aria-expanded', 'false');
            menuBtn.focus();
          }
        });
        header.querySelectorAll('.mobile-menu a').forEach(function(a){
          a.addEventListener('click', function(){
            header.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
            var mb = document.getElementById('moreBtn');
            if(mb) mb.setAttribute('aria-expanded', 'false');
          });
        });

        /* ---------- Seller / Buyer toggle ---------- */
        var roles = {
          seller: {
            title: 'لوحة تحكم البائع — عرض توضيحي',
            cards: [['12','قائمة نشطة الآن'],['48','عرض سعر هذا الأسبوع'],['96%','نسبة إتمام الصفقات']],
            note: 'تابع عروض الأسعار والمزادات والمدفوعات لحظة بلحظة من مكان واحد. (الأرقام توضيحية لمرحلة ما قبل الإطلاق)',
            points: [
              ['01','تعاملات مرنة','بِع بسعر ثابت أو افتح مزاداً — أنت من يحدد الطريقة والحد الأدنى للسعر.'],
              ['02','وصول أوسع','قائمتك تصل لشبكة التجار ومُعيدي التدوير الموثّقين في مصر والخليج والعالم.'],
              ['03','توافق مثالي','نطابق منتجك مع المشتري المناسب له في أسرع وقت ممكن، ونرشّح قوائمك لمن يطلبها.']
            ]
          },
          buyer: {
            title: 'لوحة تحكم المشتري — عرض توضيحي',
            cards: [['300+','قائمة جديدة أسبوعياً'],['8','تصنيفات رئيسية'],['360°','معاينة عند الإطلاق']],
            note: 'تابع المزادات التي تشارك فيها وطلبات الدفع والاستلام خطوة بخطوة من مكان واحد. (الأرقام توضيحية لمرحلة ما قبل الإطلاق)',
            points: [
              ['01','خامات مصنّفة بدقة','كل قائمة مراجعة ومصنّفة حسب النوع ودرجة النقاء، فتشتري ما يصلك فعلاً.'],
              ['02','معاينة قبل ما تتحرك','صور ومعاينة 360° عند الإطلاق وتقارير وزن، تختصر عليك مشاوير المعاينة غير المجدية.'],
              ['03','توافق مثالي','تنبيهات فورية عند نزول قوائم تطابق المواد والكميات التي تطلبها عادة.']
            ]
          }
        };
        var rolePoints = document.getElementById('rolePoints');
        function renderRole(key){
          var r = roles[key];
          rolePoints.innerHTML = r.points.map(function(p){
            return '<div class="role-point"><span class="n">'+p[0]+'</span><div><h3>'+p[1]+'</h3><p>'+p[2]+'</p></div></div>';
          }).join('');
          document.getElementById('dashTitle').textContent = r.title;
          document.getElementById('dashA').textContent = r.cards[0][0];
          document.getElementById('dashALabel').textContent = r.cards[0][1];
          document.getElementById('dashB').textContent = r.cards[1][0];
          document.getElementById('dashBLabel').textContent = r.cards[1][1];
          document.getElementById('dashC').textContent = r.cards[2][0];
          document.getElementById('dashCLabel').textContent = r.cards[2][1];
          document.getElementById('dashNote').textContent = r.note;
        }
        var tabSeller = document.getElementById('tabSeller');
        var tabBuyer = document.getElementById('tabBuyer');
        function setRole(key){
          tabSeller.classList.toggle('active', key === 'seller');
          tabBuyer.classList.toggle('active', key === 'buyer');
          tabSeller.setAttribute('aria-selected', key === 'seller' ? 'true' : 'false');
          tabBuyer.setAttribute('aria-selected', key === 'buyer' ? 'true' : 'false');
          renderRole(key);
        }
        tabSeller.addEventListener('click', function(){ setRole('seller'); });
        tabBuyer.addEventListener('click', function(){ setRole('buyer'); });
        renderRole('seller');

        /* ---------- Auctions ---------- */
        var H = 3600, M = 60;
        var lots = [
          { id:1, cat:'iron',      kind:'حديد وصلب',   img:'images/iron.webp',      alt:'كومة خردة حديد وصلب', title:'خردة حديد ثقيل — قصاصات هياكل ومعدات مصنع', qty:'120 طن', city:'الجبيل', bid:68400, bids:14, endsIn: 5*H + 42*M },
          { id:2, cat:'copper',    kind:'نحاس',         img:'images/copper.webp',    alt:'أسلاك نحاس خردة', title:'أسلاك نحاس مجردة درجة أولى — بالات مضغوطة', qty:'8 أطنان', city:'الرياض', bid:41200, bids:23, endsIn: 2*H + 15*M },
          { id:3, cat:'equipment', kind:'معدات',        img:'images/equipment.webp', alt:'حفارات ومعدات ثقيلة مستعملة', title:'دفعة حفارات ومعدات ثقيلة مستعملة — 6 معدات', qty:'6 معدات', city:'جدة', bid:385000, bids:9, endsIn: 26*H + 5*M },
          { id:4, cat:'iron',      kind:'حديد وصلب',   img:'images/iron.webp',      alt:'كومة خردة حديد تسليح وهياكل', title:'خردة حديد تسليح وهياكل — دفعة موقع إنشاءات', qty:'65 طناً', city:'الدمام', bid:51200, bids:7, endsIn: 8*H + 51*M },
          { id:5, cat:'aluminum',  kind:'ألومنيوم',     img:'images/aluminum.webp',  alt:'بروفايلات ألومنيوم خردة في منشأة تدوير', title:'بروفايلات ألومنيوم وقطع صب — خردة مصنع نوافذ', qty:'22 طناً', city:'الرياض', bid:96300, bids:17, endsIn: 13*H + 28*M },
          { id:6, cat:'plastic',   kind:'بلاستيك',      img:'images/plastic.webp',  alt:'بالات بلاستيك مضغوطة مرتبة حسب اللون', title:'بالات بلاستيك مضغوطة مرتبة حسب اللون', qty:'40 طناً', city:'ينبع', bid:18400, bids:6, endsIn: 31*H + 44*M },
          { id:7, cat:'cables',    kind:'كابلات',       img:'images/cables.webp',   alt:'كابلات كهربائية خردة ملونة', title:'كابلات كهرباء مشروع مفكك — بعزلها الأصلي', qty:'11 طناً', city:'الدمام', bid:54750, bids:19, endsIn: 4*H + 7*M },
          { id:8, cat:'surplus',   kind:'رواكد مخازن',  img:'images/surplus.webp',alt:'بضائع وقطع غيار داخل مستودع', title:'فائض مخزن قطع غيار وتجهيزات — بيع بالدفعة الكاملة', qty:'دفعة كاملة', city:'جدة', bid:73000, bids:8, endsIn: 19*H + 33*M }
        ];
        var now0 = Date.now();
        lots.forEach(function(l){ l.endsAt = now0 + l.endsIn * 1000; l.mine = false; });
        var grid = document.getElementById('lotsGrid');
        var pinSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>';
        var scaleSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 7l7-4 7 4M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7zM19 7l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z"/></svg>';
        function renderLots(){
          grid.innerHTML = lots.map(function(l){
            return '<article class="lot' + (l.mine ? ' winning' : '') + '" data-cat="'+l.cat+'" data-id="'+l.id+'">'
              + '<div class="ph"><img src="'+l.img+'" alt="'+l.alt+'" width="800" height="533" loading="lazy" />'
              + '<span class="kind">'+l.kind+'</span>'
              + '<span class="timer">ينتهي خلال <b data-countdown="'+l.id+'">--:--:--</b></span></div>'
              + '<div class="lot-body"><h3>'+l.title+'</h3>'
              + '<div class="lot-meta"><span>'+scaleSvg+' '+l.qty+'</span><span>'+pinSvg+' '+l.city+'</span><span>'+l.bids+' عرضاً</span></div>'
              + '<span class="mine">أنت صاحب أعلى عرض حالياً</span>'
              + '<div class="lot-bid"><div><small>أعلى عرض حالي</small><b>'+fmt(l.bid)+' <span>ر.س</span></b></div>'
              + '<button class="btn btn-green btn-sm" data-bid="'+l.id+'" type="button">زايد الآن</button></div>'
              + '<button class="lot-detail-btn" data-detail="'+l.id+'" type="button" aria-label="عرض تفاصيل: '+l.title+'">عرض التفاصيل</button>'
              + '</div></article>';
          }).join('');
        }
        renderLots();

        function tick(){
          var now = Date.now();
          lots.forEach(function(l){
            var el = grid.querySelector('[data-countdown="'+l.id+'"]');
            if(!el) return;
            var s = Math.max(0, Math.floor((l.endsAt - now) / 1000));
            var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
            function p(n){ return (n < 10 ? '0' : '') + n; }
            el.textContent = p(h) + ':' + p(m) + ':' + p(ss);
          });
        }
        tick();
        setInterval(tick, 1000);

        grid.addEventListener('click', function(e){
          var btn = e.target.closest('[data-bid]');
          if(!btn) return;
          var id = parseInt(btn.getAttribute('data-bid'), 10);
          var lot = lots.filter(function(l){ return l.id === id; })[0];
          if(!lot) return;
          var step = lot.bid >= 100000 ? 5000 : (lot.bid >= 50000 ? 1000 : 500);
          lot.bid += step;
          lot.bids += 1;
          lot.mine = true;
          if(lot.endsAt - Date.now() < 30000){ lot.endsAt = Date.now() + 30000; }
          renderLots();
          applyFilter();
          tick();
          if(typeof syncCheckout === 'function') syncCheckout();
          toast('عرض محاكاة توضيحي: ' + fmt(lot.bid) + ' ر.س — أنت الأعلى الآن في «' + lot.kind + '»');
        });

        /* ---------- Filters + search (unified: both apply together) ---------- */
        var currentFilter = 'all';
        var currentQuery = '';
        function applyFilter(f){
          if(typeof f === 'string') currentFilter = f;
          var visible = 0;
          grid.querySelectorAll('.lot').forEach(function(card){
            var show = (currentFilter === 'all' || card.getAttribute('data-cat') === currentFilter)
              && (!currentQuery || card.textContent.indexOf(currentQuery) !== -1);
            card.classList.toggle('hidden-lot', !show);
            if(show) visible += 1;
          });
          document.querySelectorAll('#lotFilters button').forEach(function(b){
            var on = b.getAttribute('data-filter') === currentFilter;
            b.classList.toggle('active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
          var empty = document.getElementById('lotsEmpty');
          if(empty) empty.hidden = visible !== 0;
        }
        window.__rakidlySearch = function(q){ currentQuery = (q || '').trim(); applyFilter(); };
        document.getElementById('lotFilters').addEventListener('click', function(e){
          var b = e.target.closest('button[data-filter]');
          if(b) applyFilter(b.getAttribute('data-filter'));
        });
        document.querySelectorAll('.cat[data-filter]').forEach(function(c){
          c.addEventListener('click', function(){
            applyFilter(c.getAttribute('data-filter'));
            document.getElementById('auctions').scrollIntoView({ behavior:'smooth' });
          });
        });

        /* ---------- Payments ---------- */
        var payMethods = {
          wallet:   { label:'ضمان الصفقة', title:'ضمان الصفقة — عبر شريك مرخّص',
                      text:'ادفع قيمة الصفقة بأي وسيلة، وتُحجز لدى شريك مدفوعات مرخّص من البنك المركزي السعودي (ساما) — راكدلي لا يحتفظ بأموال العملاء — ولا تُفرج للبائع إلا بعد تأكيدك الاستلام والوزن.',
                      step1:'تُحجز القيمة في ضمان شريك الدفع المرخّص فور إتمام الدفع — راكدلي لا يحتفظ بأموال العملاء.' },
          mada:     { label:'مدى', title:'مدى — بطاقة بنكية سعودية',
                      text:'ادفع مباشرة ببطاقة مدى من أي بنك سعودي — الوسيلة الأسرع والأكثر استخداماً داخل المملكة.',
                      step1:'يُطلب تأكيد العملية من بنكك، ثم تُحجز القيمة في ضمان شريك الدفع المرخّص فوراً.' },
          applepay: { label:'Apple Pay', title:'Apple Pay — دفع بضغطة واحدة',
                      text:'ادفع من iPhone أو Mac بالبصمة أو Face ID — بدون إدخال بيانات البطاقة كل مرة.',
                      step1:'أكّد الدفع بالبصمة أو Face ID، وتُحجز القيمة في ضمان شريك الدفع المرخّص فوراً.' },
          cards:    { label:'Visa / Mastercard', title:'Visa / Mastercard — بطاقات دولية',
                      text:'بطاقات ائتمانية وبطاقات خصم دولية — مناسبة للشركات والتجار من داخل المملكة وخارجها.',
                      step1:'تُفوَّض العملية من جهة إصدار البطاقة، ثم تُحجز القيمة في ضمان شريك الدفع المرخّص.' },
          stcpay:   { label:'STC Pay', title:'STC Pay — محفظة رقمية',
                      text:'ادفع من محفظة STC Pay الرقمية برقم جوالك — تأكيد من تطبيق المحفظة مباشرة.',
                      step1:'يصلك طلب تأكيد في تطبيق STC Pay، وبمجرد قبوله تُحجز القيمة في الضمان.' },
          bank:     { label:'تحويل بنكي (IBAN)', title:'تحويل بنكي — للصفقات الكبيرة',
                      text:'حوّل قيمة الصفقة لحساب الضمان لدى شريك الدفع المرخّص برقم IBAN — الأنسب للصفقات الكبيرة والأصول الصناعية.',
                      step1:'يصلك رقم IBAN حساب الضمان ورقم مرجع الصفقة على جوالك — حوّل به واذكر المرجع في بيان التحويل، وتُطابَق الحوالة خلال يوم عمل.' }
        };
        var currentPay = 'wallet';
        var payDetailTitle = document.getElementById('payDetailTitle');
        var payDetailText = document.getElementById('payDetailText');
        var payStep1 = document.getElementById('payStep1');
        var coMethodLabel = document.getElementById('coMethodLabel');
        function setPay(key){
          currentPay = key;
          var m = payMethods[key];
          document.querySelectorAll('#payGrid .pay-card').forEach(function(c){
            var on = c.getAttribute('data-pay') === key;
            c.classList.toggle('selected', on);
            c.setAttribute('aria-checked', on ? 'true' : 'false');
          });
          payDetailTitle.textContent = m.title;
          payDetailText.textContent = m.text;
          payStep1.textContent = m.step1;
          coMethodLabel.textContent = m.label;
        }
        document.getElementById('payGrid').addEventListener('click', function(e){
          var c = e.target.closest('[data-pay]');
          if(c) setPay(c.getAttribute('data-pay'));
        });

        var coLot = document.getElementById('coLot');
        lots.forEach(function(l){
          var opt = document.createElement('option');
          opt.value = l.id;
          opt.textContent = l.kind + ' — ' + l.title + ' · أعلى عرض ' + fmt(l.bid) + ' ر.س';
          coLot.appendChild(opt);
        });
        function syncCheckout(){
          Array.prototype.forEach.call(coLot.options, function(opt){
            var l = lots.filter(function(x){ return String(x.id) === opt.value; })[0];
            if(l) opt.textContent = l.kind + ' — ' + l.title + ' · أعلى عرض ' + fmt(l.bid) + ' ر.س';
          });
          syncAmount();
        }
        function currentLot(){
          var id = parseInt(coLot.value, 10);
          return lots.filter(function(l){ return l.id === id; })[0] || lots[0];
        }
        function syncAmount(){ document.getElementById('coAmount').textContent = fmt(currentLot().bid); }
        coLot.addEventListener('change', syncAmount);
        syncAmount();

        var lastPaySummary = '';
        document.getElementById('checkoutForm').addEventListener('submit', function(e){
          e.preventDefault();
          var name = document.getElementById('coName').value.trim();
          if(!name){ var nf = setFieldError('coName', 'فضلاً اكتب اسم الشركة الدافعة قبل إتمام الدفع.');
            toast('فضلاً اكتب اسم الشركة الدافعة قبل إتمام الدفع.'); if(nf) nf.focus(); return; }
          setFieldError('coName', '');
          var lot = currentLot();
          var m = payMethods[currentPay];
          var ref = 'SCP-PAY-' + Math.floor(100000 + Math.random() * 900000);
          lastPaySummary = 'أنا جاي من صفحة راكدلي\nطلب إتمام صفقة — راكدلي Rakidly\nرقم المرجع: ' + ref
            + '\nالصفقة: ' + lot.kind + ' — ' + lot.title
            + '\nالكمية: ' + lot.qty + ' · المدينة: ' + lot.city
            + '\nقيمة الصفقة: ' + fmt(lot.bid) + ' ر.س'
            + '\nوسيلة الدفع: ' + m.label
            + '\nالشركة الدافعة: ' + name;
          document.getElementById('paySummary').textContent = lastPaySummary
            + '\n\nاضغط إرسال عبر واتساب ليصلنا طلبك. طلب إتمام صفقة — مرحلة ما قبل الإطلاق: لم يُخصم أي مبلغ. عند الإطلاق الرسمي تُحجز القيمة لدى شريك مدفوعات مرخّص من البنك المركزي السعودي (ساما) — راكدلي لا يحتفظ بأموال العملاء — ولا تُفرج للبائع إلا بعد تأكيدك الاستلام والوزن من حسابك.';
          var done = document.getElementById('payDone');
          done.classList.add('show');
          done.scrollIntoView({ behavior:'smooth', block:'center' });
          toast('طلب إتمام الصفقة جاهز — اضغط إرسال عبر واتساب ليصلنا. المرجع ' + ref + ' بمبلغ ' + fmt(lot.bid) + ' ر.س — بدون أي خصم فعلي قبل الإطلاق.');
          sendActions('paySend', lastPaySummary, 'scrapi-order.txt');
        });
        document.getElementById('copyPay').addEventListener('click', function(){
          if(!lastPaySummary) return;
          if(navigator.clipboard && navigator.clipboard.writeText){
            navigator.clipboard.writeText(lastPaySummary).then(function(){ toast('تم نسخ ملخص الدفع.'); }, function(){ toast('تعذّر النسخ التلقائي — الملخص ظاهر أمامك.'); });
          } else {
            toast('الملخص ظاهر أمامك في بطاقة التأكيد.');
          }
        });

        /* ---------- Store buttons ---------- */
        document.querySelectorAll('.store-btn').forEach(function(b){
          b.addEventListener('click', function(){
            toast('تطبيق راكدلي يُطلق قريباً على ' + b.getAttribute('data-store') + ' — سجّل حسابك وسيصلك رابط التحميل عند الإطلاق.');
          });
        });

        /* ---------- Register form ---------- */
        var regSeller = document.getElementById('regSeller');
        var regBuyer = document.getElementById('regBuyer');
        var accountType = 'بائع';
        function setAccount(t){
          accountType = t;
          regSeller.classList.toggle('active', t === 'بائع');
          regBuyer.classList.toggle('active', t !== 'بائع');
          regSeller.setAttribute('aria-pressed', t === 'بائع' ? 'true' : 'false');
          regBuyer.setAttribute('aria-pressed', t !== 'بائع' ? 'true' : 'false');
        }
        regSeller.addEventListener('click', function(){ setAccount('بائع'); });
        regBuyer.addEventListener('click', function(){ setAccount('مشتري / تاجر'); });

        var lastSummary = '';
        document.getElementById('regForm').addEventListener('submit', function(e){
          e.preventDefault();
          var company = document.getElementById('fCompany').value.trim();
          var city = document.getElementById('fCity').value;
          var cat = document.getElementById('fCat').value;
          var phone = document.getElementById('fPhone').value.trim();
          var contact = document.getElementById('fContact').value.trim();
          var email = document.getElementById('fEmail').value.trim();
          var payPref = document.getElementById('fPay').value;
          var req = [['fCompany', company, 'فضلاً اكتب اسم الشركة أو المنشأة.'],
                     ['fCity', city, 'فضلاً اختر المدينة.'],
                     ['fCat', cat, 'فضلاً اختر النشاط الأساسي.'],
                     ['fPhone', phone, 'فضلاً اكتب رقم الجوال (واتساب).'],
                     ['fContact', contact, 'فضلاً اكتب اسم مسؤول التواصل.']];
          var firstBad = null;
          req.forEach(function(r){
            var f = setFieldError(r[0], r[1] ? '' : r[2]);
            if(!r[1] && !firstBad) firstBad = f;
          });
          if(firstBad){
            toast('فضلاً أكمل جميع الحقول قبل الإرسال.');
            firstBad.focus();
            return;
          }
          var phoneDigits = phone.replace(/[\s\-()]/g, '');
          var phoneOk = /^05\d{8}$/.test(phoneDigits)
            || /^\+9665\d{8}$/.test(phoneDigits)
            || /^009665\d{8}$/.test(phoneDigits)
            || /^\+\d{8,15}$/.test(phoneDigits);
          if(!phoneOk){
            var pf = setFieldError('fPhone', 'فضلاً اكتب رقم جوال صحيحًا، مثال: 05xxxxxxxx أو بصيغة دولية +9665xxxxxxxx.');
            toast('فضلاً اكتب رقم جوال صحيحًا قبل الإرسال.');
            if(pf) pf.focus();
            return;
          }
          setFieldError('fPhone', '');
          if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){
            var ef = setFieldError('fEmail', 'فضلاً اكتب بريدًا إلكترونيًا صحيحًا، مثال: name@company.com — أو اتركه فارغًا.');
            toast('فضلاً اكتب بريدًا إلكترونيًا صحيحًا أو اتركه فارغًا.');
            if(ef) ef.focus();
            return;
          }
          setFieldError('fEmail', '');
          var regRef = 'SCR-REG-' + Math.floor(100000 + Math.random() * 900000);
          lastSummary = 'أنا جاي من صفحة راكدلي\nطلب تسجيل في راكدلي Rakidly\nرقم المرجع: ' + regRef + '\nنوع الحساب: ' + accountType
            + '\nالشركة: ' + company + '\nالمدينة: ' + city
            + '\nالنشاط الأساسي: ' + cat + '\nالجوال: ' + phone
            + '\nمسؤول التواصل: ' + contact
            + (email ? '\nالبريد الإلكتروني: ' + email : '')
            + (payPref ? '\nوسيلة الدفع المفضلة: ' + payPref : '');
          document.getElementById('regSummary').textContent = lastSummary
            + '\n\nبعد إرسال هذا الطلب عبر واتساب، سيتواصل معك فريق راكدلي على هذا الرقم عند فتح باب التسجيل.';
          var done = document.getElementById('regDone');
          done.classList.add('show');
          done.scrollIntoView({ behavior:'smooth', block:'center' });
          toast('طلبك جاهز — اضغط إرسال عبر واتساب ليصلنا. رقم مرجعك ' + regRef + ' — أهلاً بك في راكدلي.');
          sendActions('regSend', lastSummary, 'scrapi-registration.txt');
        });
        document.getElementById('copyReg').addEventListener('click', function(){
          if(!lastSummary) return;
          if(navigator.clipboard && navigator.clipboard.writeText){
            navigator.clipboard.writeText(lastSummary).then(function(){ toast('تم نسخ ملخص الطلب.'); }, function(){ toast('تعذّر النسخ التلقائي — الملخص ظاهر أمامك.'); });
          } else {
            toast('الملخص ظاهر أمامك في بطاقة التأكيد.');
          }
        });
      })();

if('serviceWorker' in navigator){ window.addEventListener('load',function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); }); }

      (function(){
        "use strict";
        var form = document.getElementById('heroSearch');
        var input = document.getElementById('heroSearchInput');
        if(form && input){
          form.addEventListener('submit', function(e){
            e.preventDefault();
            if(window.__rakidlySearch) window.__rakidlySearch(input.value);
            document.getElementById('auctions').scrollIntoView({ behavior:'smooth' });
          });
          input.addEventListener('input', function(){
            if(window.__rakidlySearch) window.__rakidlySearch(input.value);
          });
        }
        var detail = document.getElementById('lotDetail');
        var currentId = null;
        function fillFromCard(card){
          if(!card) return;
          var img = card.querySelector('img');
          document.getElementById('ldImg').src = img ? img.getAttribute('src') : '';
          document.getElementById('ldImg').alt = img ? img.alt : '';
          document.getElementById('ldTitle').textContent = card.querySelector('h3').textContent;
          var kind = card.querySelector('.kind');
          document.getElementById('ldKind').textContent = kind ? kind.textContent : '—';
          var meta = card.querySelectorAll('.lot-meta span');
          document.getElementById('ldQty').textContent = (meta[0] ? meta[0].textContent.trim() : '—') + ' (التسوية على الوزن المعتمد بشهادة ميزان)';
          document.getElementById('ldCity').textContent = meta[1] ? meta[1].textContent.trim() : '—';
          var bid = card.querySelector('.lot-bid b');
          document.getElementById('ldBid').textContent = bid ? bid.textContent : '—';
          var timer = card.querySelector('[data-countdown]');
          detailMetaPrefix = meta[2] ? meta[2].textContent.trim() : '';
          document.getElementById('ldMeta').textContent = detailMetaPrefix + (timer ? ' · ينتهي خلال ' + timer.textContent : '');
        }
        var detailMetaPrefix = '';
        setInterval(function(){
          if(!detail || !detail.classList.contains('show') || !currentId) return;
          var g = document.getElementById('lotsGrid');
          var t = g ? g.querySelector('[data-countdown="' + currentId + '"]') : null;
          var card = g ? g.querySelector('.lot[data-id="' + currentId + '"]') : null;
          if(t) document.getElementById('ldMeta').textContent = detailMetaPrefix + ' · ينتهي خلال ' + t.textContent;
          if(card){
            var bid = card.querySelector('.lot-bid b');
            if(bid) document.getElementById('ldBid').textContent = bid.textContent;
          }
        }, 1000);
        var grid = document.getElementById('lotsGrid');
        if(grid && detail){
          grid.addEventListener('click', function(e){
            if(e.target.closest('[data-bid]')) return;
            var db = e.target.closest('[data-detail]');
            if(db){
              var dcard = grid.querySelector('.lot[data-id="' + db.getAttribute('data-detail') + '"]');
              if(dcard){ currentId = db.getAttribute('data-detail'); fillFromCard(dcard);
                detail.classList.add('show'); detail.scrollIntoView({ behavior:'smooth' }); }
              return;
            }
            var card = e.target.closest('.lot');
            if(!card) return;
            currentId = card.getAttribute('data-id');
            fillFromCard(card);
            detail.classList.add('show');
            detail.scrollIntoView({ behavior:'smooth' });
          });
        }
        var bidBtn = document.getElementById('ldBidBtn');
        if(bidBtn){
          bidBtn.addEventListener('click', function(){
            if(!currentId) return;
            var btn = grid.querySelector('[data-bid="' + currentId + '"]');
            if(btn){ btn.click(); }
            fillFromCard(grid.querySelector('.lot[data-id="' + currentId + '"]'));
          });
        }
        var m = (location.hash || '').match(/^#lot-(\d+)$/);
        if(m && grid && detail){
          var card = grid.querySelector('.lot[data-id="' + m[1] + '"]');
          if(card){ currentId = m[1]; fillFromCard(card); detail.classList.add('show');
            setTimeout(function(){ detail.scrollIntoView(); }, 60); }
        }
        var closeBtn = document.getElementById('ldClose');
        if(closeBtn){ closeBtn.addEventListener('click', function(){ detail.classList.remove('show'); }); }
        document.addEventListener('keydown', function(e){
          if(e.key === 'Escape' && detail && detail.classList.contains('show')){
            detail.classList.remove('show');
            var back = grid ? grid.querySelector('[data-detail="' + currentId + '"]') : null;
            if(back) back.focus();
          }
        });
      })();
