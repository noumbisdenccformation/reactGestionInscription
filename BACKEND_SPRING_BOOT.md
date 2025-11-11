# 🍃 Configuration Backend Spring Boot 3

## 📋 Structure du Projet Backend

```
backend/
├── src/main/java/com/inscription/
│   ├── config/
│   │   ├── SecurityConfig.java
│   │   ├── CorsConfig.java
│   │   └── EmailConfig.java
│   ├── controller/
│   │   ├── AuthController.java
│   │   ├── InscriptionController.java
│   │   └── AdminController.java
│   ├── service/
│   │   ├── AuthService.java
│   │   ├── InscriptionService.java
│   │   ├── DocumentService.java
│   │   ├── EmailService.java
│   │   └── PaymentService.java
│   ├── repository/
│   │   ├── UserRepository.java
│   │   ├── InscriptionRepository.java
│   │   └── DocumentRepository.java
│   ├── model/
│   │   ├── User.java
│   │   ├── Inscription.java
│   │   ├── Document.java
│   │   └── Payment.java
│   ├── dto/
│   │   ├── LoginRequest.java
│   │   ├── RegisterRequest.java
│   │   ├── InscriptionDTO.java
│   │   └── ApiResponse.java
│   └── security/
│       ├── JwtTokenProvider.java
│       └── JwtAuthenticationFilter.java
└── src/main/resources/
    ├── application.yml
    └── templates/
        └── emails/
```

## 🔧 Dependencies (pom.xml)

```xml
<dependencies>
    <!-- Spring Boot Starters -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-validation</artifactId>
    </dependency>
    
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-mail</artifactId>
    </dependency>
    
    <!-- Database -->
    <dependency>
        <groupId>org.postgresql</groupId>
        <artifactId>postgresql</artifactId>
        <scope>runtime</scope>
    </dependency>
    
    <!-- JWT -->
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-api</artifactId>
        <version>0.11.5</version>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-impl</artifactId>
        <version>0.11.5</version>
        <scope>runtime</scope>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-jackson</artifactId>
        <version>0.11.5</version>
        <scope>runtime</scope>
    </dependency>
    
    <!-- Lombok -->
    <dependency>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok</artifactId>
        <optional>true</optional>
    </dependency>
    
    <!-- File Upload -->
    <dependency>
        <groupId>commons-io</groupId>
        <artifactId>commons-io</artifactId>
        <version>2.11.0</version>
    </dependency>
    
    <!-- PDF Generation -->
    <dependency>
        <groupId>com.itextpdf</groupId>
        <artifactId>itext7-core</artifactId>
        <version>7.2.5</version>
        <type>pom</type>
    </dependency>
    
    <!-- Excel Export -->
    <dependency>
        <groupId>org.apache.poi</groupId>
        <artifactId>poi-ooxml</artifactId>
        <version>5.2.3</version>
    </dependency>
    
    <!-- Stripe Payment -->
    <dependency>
        <groupId>com.stripe</groupId>
        <artifactId>stripe-java</artifactId>
        <version>22.30.0</version>
    </dependency>
    
    <!-- OAuth2 -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-oauth2-client</artifactId>
    </dependency>
    
    <!-- Quartz Scheduler -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-quartz</artifactId>
    </dependency>
</dependencies>
```

## ⚙️ Configuration (application.yml)

```yaml
spring:
  application:
    name: inscription-platform
  
  datasource:
    url: jdbc:postgresql://localhost:5432/inscription_db
    username: postgres
    password: your_password
    driver-class-name: org.postgresql.Driver
  
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
    properties:
      hibernate:
        format_sql: true
        dialect: org.hibernate.dialect.PostgreSQLDialect
  
  servlet:
    multipart:
      max-file-size: 10MB
      max-request-size: 10MB
  
  mail:
    host: smtp.gmail.com
    port: 587
    username: your-email@gmail.com
    password: your-app-password
    properties:
      mail:
        smtp:
          auth: true
          starttls:
            enable: true
  
  security:
    oauth2:
      client:
        registration:
          google:
            client-id: ${GOOGLE_CLIENT_ID}
            client-secret: ${GOOGLE_CLIENT_SECRET}
            scope: profile, email
          microsoft:
            client-id: ${MICROSOFT_CLIENT_ID}
            client-secret: ${MICROSOFT_CLIENT_SECRET}
            scope: openid, profile, email

server:
  port: 8080

app:
  jwt:
    secret: ${JWT_SECRET:your-secret-key-change-in-production}
    expiration: 86400000 # 24 hours
  
  upload:
    dir: ./uploads
  
  stripe:
    api-key: ${STRIPE_API_KEY}
  
  cors:
    allowed-origins: http://localhost:3000
```

## 🔐 Security Configuration

```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf().disable()
            .cors()
            .and()
            .sessionManagement()
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            .and()
            .authorizeHttpRequests()
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .requestMatchers("/api/inscriptions/**").hasAnyRole("CANDIDATE", "ADMIN")
                .anyRequest().authenticated()
            .and()
            .addFilterBefore(jwtAuthenticationFilter(), 
                UsernamePasswordAuthenticationFilter.class);
        
        return http.build();
    }
    
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
```

## 📧 Email Service avec MJML

```java
@Service
public class EmailService {
    
    @Autowired
    private JavaMailSender mailSender;
    
    public void sendWelcomeEmail(User user, String credentials) {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);
        
        helper.setTo(user.getEmail());
        helper.setSubject("Bienvenue - Votre inscription est confirmée");
        
        String htmlContent = buildWelcomeEmailTemplate(user, credentials);
        helper.setText(htmlContent, true);
        
        mailSender.send(message);
    }
    
    public void sendApplicationStatusEmail(User user, String status) {
        // Implementation
    }
    
    private String buildWelcomeEmailTemplate(User user, String credentials) {
        // MJML template compilation
        return """
            <mjml>
              <mj-body>
                <mj-section>
                  <mj-column>
                    <mj-text font-size="20px">
                      Bienvenue %s!
                    </mj-text>
                    <mj-text>
                      Votre inscription a été confirmée.
                    </mj-text>
                    <mj-button href="http://localhost:3000/login">
                      Se connecter
                    </mj-button>
                  </mj-column>
                </mj-section>
              </mj-body>
            </mjml>
            """.formatted(user.getFirstName());
    }
}
```

## 📄 Document Service avec OCR

```java
@Service
public class DocumentService {
    
    @Value("${app.upload.dir}")
    private String uploadDir;
    
    public Document uploadDocument(MultipartFile file, 
                                   Long inscriptionId, 
                                   DocumentType type) {
        // Validate file
        validateFile(file);
        
        // Save file
        String fileName = generateFileName(file);
        Path filePath = Paths.get(uploadDir, fileName);
        Files.copy(file.getInputStream(), filePath);
        
        // Create document record
        Document document = new Document();
        document.setFileName(fileName);
        document.setFilePath(filePath.toString());
        document.setFileType(file.getContentType());
        document.setFileSize(file.getSize());
        document.setType(type);
        document.setInscriptionId(inscriptionId);
        document.setStatus(DocumentStatus.PENDING);
        
        // OCR processing for transcripts
        if (type == DocumentType.TRANSCRIPT) {
            processOCR(document);
        }
        
        return documentRepository.save(document);
    }
    
    private void processOCR(Document document) {
        // Tesseract OCR implementation
        // Extract text from document
        // Validate extracted data
    }
    
    private void validateFile(MultipartFile file) {
        if (file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }
        
        if (file.getSize() > 5 * 1024 * 1024) {
            throw new IllegalArgumentException("File too large");
        }
        
        String contentType = file.getContentType();
        if (!isValidContentType(contentType)) {
            throw new IllegalArgumentException("Invalid file type");
        }
    }
}
```

## 💳 Payment Service avec Stripe

```java
@Service
public class PaymentService {
    
    @Value("${app.stripe.api-key}")
    private String stripeApiKey;
    
    @PostConstruct
    public void init() {
        Stripe.apiKey = stripeApiKey;
    }
    
    public PaymentIntent createPaymentIntent(Long inscriptionId, Long amount) {
        Map<String, Object> params = new HashMap<>();
        params.put("amount", amount * 100); // Convert to cents
        params.put("currency", "eur");
        params.put("metadata", Map.of("inscriptionId", inscriptionId));
        
        PaymentIntent paymentIntent = PaymentIntent.create(params);
        
        // Save payment record
        Payment payment = new Payment();
        payment.setInscriptionId(inscriptionId);
        payment.setAmount(amount);
        payment.setStripePaymentIntentId(paymentIntent.getId());
        payment.setStatus(PaymentStatus.PENDING);
        paymentRepository.save(payment);
        
        return paymentIntent;
    }
    
    public void handleWebhook(String payload, String sigHeader) {
        Event event = Webhook.constructEvent(payload, sigHeader, webhookSecret);
        
        if ("payment_intent.succeeded".equals(event.getType())) {
            PaymentIntent paymentIntent = (PaymentIntent) event.getData().getObject();
            updatePaymentStatus(paymentIntent.getId(), PaymentStatus.COMPLETED);
        }
    }
}
```

## 🔄 Workflow Service

```java
@Service
public class WorkflowService {
    
    @Autowired
    private EmailService emailService;
    
    @Transactional
    public void processInscriptionWorkflow(Long inscriptionId) {
        Inscription inscription = inscriptionRepository.findById(inscriptionId)
            .orElseThrow();
        
        // Step 1: Validate documents
        validateDocuments(inscription);
        
        // Step 2: Check payment
        if (!isPaymentCompleted(inscription)) {
            throw new IllegalStateException("Payment not completed");
        }
        
        // Step 3: Submit to academic service
        submitToAcademicService(inscription);
        
        // Step 4: Submit to financial service
        submitToFinancialService(inscription);
        
        // Step 5: Update status
        inscription.setStatus(InscriptionStatus.UNDER_REVIEW);
        inscriptionRepository.save(inscription);
        
        // Step 6: Send notification
        emailService.sendApplicationStatusEmail(
            inscription.getUser(), 
            "under_review"
        );
    }
    
    @Async
    public void validateInscription(Long inscriptionId, boolean approved, String reason) {
        Inscription inscription = inscriptionRepository.findById(inscriptionId)
            .orElseThrow();
        
        if (approved) {
            inscription.setStatus(InscriptionStatus.APPROVED);
            
            // Generate credentials
            String credentials = generateCredentials(inscription.getUser());
            
            // Send welcome email
            emailService.sendWelcomeEmail(inscription.getUser(), credentials);
        } else {
            inscription.setStatus(InscriptionStatus.REJECTED);
            inscription.setRejectionReason(reason);
            
            // Send rejection email
            emailService.sendRejectionEmail(inscription.getUser(), reason);
        }
        
        inscriptionRepository.save(inscription);
    }
}
```

## 📊 Admin Statistics Service

```java
@Service
public class AdminStatisticsService {
    
    public DashboardStats getDashboardStats() {
        DashboardStats stats = new DashboardStats();
        
        stats.setTotalInscriptions(inscriptionRepository.count());
        stats.setPendingInscriptions(
            inscriptionRepository.countByStatus(InscriptionStatus.PENDING)
        );
        stats.setApprovedInscriptions(
            inscriptionRepository.countByStatus(InscriptionStatus.APPROVED)
        );
        stats.setSuccessRate(calculateSuccessRate());
        stats.setMonthlyTrend(getMonthlyTrend());
        stats.setPopularPrograms(getPopularPrograms());
        
        return stats;
    }
    
    public List<InscriptionHeatmapData> getHeatmapData() {
        // Generate heatmap data for inscriptions by date
        return inscriptionRepository.getInscriptionsByDate();
    }
    
    public byte[] exportToExcel(List<Inscription> inscriptions) {
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Inscriptions");
        
        // Create header row
        Row headerRow = sheet.createRow(0);
        headerRow.createCell(0).setCellValue("ID");
        headerRow.createCell(1).setCellValue("Nom");
        headerRow.createCell(2).setCellValue("Email");
        headerRow.createCell(3).setCellValue("Programme");
        headerRow.createCell(4).setCellValue("Statut");
        headerRow.createCell(5).setCellValue("Date");
        
        // Fill data
        int rowNum = 1;
        for (Inscription inscription : inscriptions) {
            Row row = sheet.createRow(rowNum++);
            row.createCell(0).setCellValue(inscription.getId());
            row.createCell(1).setCellValue(inscription.getUser().getFullName());
            row.createCell(2).setCellValue(inscription.getUser().getEmail());
            row.createCell(3).setCellValue(inscription.getProgram());
            row.createCell(4).setCellValue(inscription.getStatus().name());
            row.createCell(5).setCellValue(inscription.getCreatedAt().toString());
        }
        
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        workbook.write(outputStream);
        return outputStream.toByteArray();
    }
}
```

## 🗄️ Database Schema

```sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE inscriptions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    program VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL,
    personal_info JSONB,
    academic_info JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE documents (
    id BIGSERIAL PRIMARY KEY,
    inscription_id BIGINT REFERENCES inscriptions(id),
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_type VARCHAR(100),
    file_size BIGINT,
    type VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payments (
    id BIGSERIAL PRIMARY KEY,
    inscription_id BIGINT REFERENCES inscriptions(id),
    amount DECIMAL(10, 2) NOT NULL,
    stripe_payment_intent_id VARCHAR(255),
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🚀 Démarrage

```bash
# Créer la base de données
createdb inscription_db

# Lancer l'application
./mvnw spring-boot:run
```

L'API sera accessible sur `http://localhost:8080`
