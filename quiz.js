window.quiz = {
  "id": "aws-saa",
  "title": "AWS認定 ソリューションアーキテクト – アソシエイト",
  "color": "#a66100",
  "scope": {
    "version": "SAA-C03",
    "status": "2026-12-30確認・現行試験ガイドに基づく独自4択",
    "examMinutes": 130,
    "totalQuestions": 65,
    "scoredQuestions": 50,
    "unscoredQuestions": 15,
    "passingScaledScore": 720,
    "scaledScoreRange": [
      100,
      1000
    ],
    "domainWeights": [
      30,
      26,
      24,
      20
    ],
    "coverage": "入門〜中級の初期問題集であり、多肢選択や全試験範囲を網羅しない",
    "answerIndex": "zero-based integer"
  },
  "sources": [
    {
      "label": "公式試験ガイド（現行）",
      "url": "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html"
    },
    {
      "label": "公式試験と公式練習問題",
      "url": "https://aws.amazon.com/certification/certified-solutions-architect-associate/"
    },
    {
      "label": "AWS認定契約",
      "url": "https://aws.amazon.com/certification/certification-agreement/"
    }
  ],
  "questions": [
    {
      "id": "aws-saa-001",
      "subject": "安全なアーキテクチャ",
      "question": "EC2上のアプリがS3へアクセスする。長期間有効な認証情報をサーバーに保存せず、必要な権限だけを付与したい。適切な設計は？",
      "choices": [
        "ルートユーザーの認証情報を設定する",
        "S3バケットをパブリックにする",
        "EC2にIAMロールを関連付ける",
        "IAMユーザーのアクセスキーをAMIに保存する"
      ],
      "answer": "EC2にIAMロールを関連付ける",
      "explanation": "EC2に関連付けたロールから一時的な認証情報を取得でき、最小権限を適用できる。",
      "source": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-002",
      "subject": "安全なアーキテクチャ",
      "question": "Webサーバー群とDBを同じVPCに配置する。DBの3306番ポートにはWebサーバー群だけから接続を許可したい。どの設定が適切か？",
      "choices": [
        "DBにインターネットゲートウェイを付ける",
        "DBのセキュリティグループでWeb用セキュリティグループを送信元として許可する",
        "Webサーバーの公開IPを任意の範囲で許可する",
        "DBのセキュリティグループですべてのインターネットIPを許可する"
      ],
      "answer": "DBのセキュリティグループでWeb用セキュリティグループを送信元として許可する",
      "explanation": "セキュリティグループを送信元に指定すると、該当グループのENIからの通信に限定できる。",
      "source": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-003",
      "subject": "安全なアーキテクチャ",
      "question": "社内の複数AWSアカウントで、開発チームの利用できるAWSサービスの上限を組織全体で設定したい。何を使用するか？",
      "choices": [
        "CloudWatchダッシュボード",
        "AWS Organizationsのサービスコントロールポリシー（SCP）",
        "Route 53のルーティングポリシー",
        "S3ライフサイクルルール"
      ],
      "answer": "AWS Organizationsのサービスコントロールポリシー（SCP）",
      "explanation": "SCPはメンバーアカウントの権限の上限を定める。SCP自身は権限を付与しない。",
      "source": "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-004",
      "subject": "安全なアーキテクチャ",
      "question": "アプリが使用するRDSのパスワードを安全に保存し、自動ローテーションも行いたい。適切なサービスは？",
      "choices": [
        "AWS Secrets Manager",
        "Amazon Route 53",
        "Amazon CloudFront",
        "AWS Cost Explorer"
      ],
      "answer": "AWS Secrets Manager",
      "explanation": "Secrets Managerはシークレットを保存し、対応構成ではローテーションを自動化できる。",
      "source": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-005",
      "subject": "安全なアーキテクチャ",
      "question": "公開Webアプリに対するSQLインジェクションや悪意のあるHTTPリクエストをロードバランサーの前で検査したい。適切なサービスは？",
      "choices": [
        "Amazon SQS",
        "AWS WAF",
        "Amazon EBS",
        "AWS Direct Connect"
      ],
      "answer": "AWS WAF",
      "explanation": "WAFはHTTP(S)リクエストをルールに従って検査し、SQLインジェクションなどを緩和できる。",
      "source": "https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-006",
      "subject": "安全なアーキテクチャ",
      "question": "複数部門の社員が複数AWSアカウントへサインインする。個別にIAMユーザーを作らず、SSOでアクセス管理したい。何を選ぶか？",
      "choices": [
        "AWS Artifact",
        "Amazon Inspector",
        "AWS CloudFormation",
        "AWS IAM Identity Center"
      ],
      "answer": "AWS IAM Identity Center",
      "explanation": "IAM Identity Centerは組織内アカウントやアプリへのユーザーアクセスを集中管理できる。",
      "source": "https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-007",
      "subject": "安全なアーキテクチャ",
      "question": "S3に保存する機密データで暗号鍵のポリシー管理と利用監査を行いたい。サーバー側暗号化の適切な選択肢は？",
      "choices": [
        "S3のパブリックアクセス許可",
        "SSE-S3のみ",
        "CloudFrontのキャッシュポリシーのみ",
        "SSE-KMSと管理対象のKMSキー"
      ],
      "answer": "SSE-KMSと管理対象のKMSキー",
      "explanation": "SSE-KMSではKMSキーによる暗号化と鍵の権限制御・監査が可能。",
      "source": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-008",
      "subject": "安全なアーキテクチャ",
      "question": "ALBのHTTPSリスナーで公的に信頼される証明書を管理したい。AWS管理の公開証明書をリクエストできるサービスは？",
      "choices": [
        "AWS Certificate Manager",
        "AWS Config",
        "Amazon CloudWatch",
        "AWS Trusted Advisor"
      ],
      "answer": "AWS Certificate Manager",
      "explanation": "ACMはSSL/TLS証明書をプロビジョニング・管理し、対応AWSサービスへ連携できる。",
      "source": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-009",
      "subject": "耐障害性のあるアーキテクチャ",
      "question": "注文処理へ集中的にリクエストが到着する。ワーカーが一時停止しても注文を失わず、非同期処理したい。何を使うか？",
      "choices": [
        "Amazon SQSキュー",
        "Amazon EFSをDNSに設定する",
        "Amazon Route 53のみ",
        "Amazon CloudFrontのキャッシュだけ"
      ],
      "answer": "Amazon SQSキュー",
      "explanation": "SQSでメッセージを保持し、ワーカーは取得したメッセージを非同期に処理できる。",
      "source": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-010",
      "subject": "耐障害性のあるアーキテクチャ",
      "question": "単一AZ障害でRDSのデータベースが停止しないよう、同一リージョン内で自動フェイルオーバーしたい。適切なRDS構成は？",
      "choices": [
        "単一AZのDBインスタンス",
        "Multi-AZ DBインスタンス配置",
        "同一インスタンス内での追加ユーザー作成",
        "DBのバックアップを無効にする"
      ],
      "answer": "Multi-AZ DBインスタンス配置",
      "explanation": "Multi-AZ DBインスタンス配置では別AZに同期スタンバイを持ち、障害時にフェイルオーバーできる。",
      "source": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-011",
      "subject": "耐障害性のあるアーキテクチャ",
      "question": "Webサービスで特定AZの障害時も他AZのEC2にリクエストを処理させたい。適切な構成は？",
      "choices": [
        "単一AZの固定EC2インスタンスのみ",
        "全EC2を同一AZに集約する",
        "単一AZで同じIPのDNSレコードを追加する",
        "複数AZにEC2 Auto ScalingグループとApplication Load Balancerを構成する"
      ],
      "answer": "複数AZにEC2 Auto ScalingグループとApplication Load Balancerを構成する",
      "explanation": "ALBが有効AZの健全なターゲットにトラフィックを分配し、Auto Scalingでインスタンス数を維持できる。",
      "source": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-012",
      "subject": "耐障害性のあるアーキテクチャ",
      "question": "注文完了イベントを、在庫・通知・分析の3処理にそれぞれ確実に非同期配信したい。各処理に独立したキューが必要な場合は？",
      "choices": [
        "S3オブジェクトを毎回手動メール送信する",
        "3処理で単一のSQSキューを競合消費する",
        "単一のEC2上で逐次実行しキューを持たない",
        "Amazon SNSトピックから処理別SQSキューに配信する"
      ],
      "answer": "Amazon SNSトピックから処理別SQSキューに配信する",
      "explanation": "SNSと複数SQSのファンアウトにより、購読者それぞれにメッセージを配信できる。",
      "source": "https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-013",
      "subject": "耐障害性のあるアーキテクチャ",
      "question": "災害時の許容データ損失は最大15分である。これはどの指標か？",
      "choices": [
        "復旧時間目標（RTO）",
        "復旧時点目標（RPO）",
        "平均修復時間（MTTR）",
        "CPU使用率"
      ],
      "answer": "復旧時点目標（RPO）",
      "explanation": "RPOは復旧時に許容されるデータ損失の時間幅。RTOはサービス復旧までの目標時間。",
      "source": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/recovery-time-and-recovery-point-objectives.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-014",
      "subject": "耐障害性のあるアーキテクチャ",
      "question": "メインリージョンのWebエンドポイントが異常になったとき、正常な待機リージョンのエンドポイントにDNSで切り替えたい。利用する機能は？",
      "choices": [
        "Route 53ヘルスチェック付きフェイルオーバールーティング",
        "EBSスナップショットの共有",
        "S3 Transfer Acceleration",
        "IAM Access Analyzer"
      ],
      "answer": "Route 53ヘルスチェック付きフェイルオーバールーティング",
      "explanation": "Route 53のフェイルオーバールーティングはヘルスチェックと組み合わせてプライマリからセカンダリへ切り替えられる。",
      "source": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-failover.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-015",
      "subject": "耐障害性のあるアーキテクチャ",
      "question": "複数のLambda処理を順序・分岐・再試行ルール付きで実行したい。各処理の状態遷移も確認可能にしたい。適切なサービスは？",
      "choices": [
        "Amazon Route 53",
        "Amazon Macie",
        "AWS Step Functions",
        "Amazon ECR"
      ],
      "answer": "AWS Step Functions",
      "explanation": "Step Functionsは状態マシンを使ってワークフローを定義し、エラー処理・再試行・分岐を実装できる。",
      "source": "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-016",
      "subject": "高パフォーマンスのアーキテクチャ",
      "question": "複数AZのLinux EC2が同時に同じPOSIXファイルシステムをマウントし、共有ファイルを操作したい。適切なストレージは？",
      "choices": [
        "単一EC2のみのインスタンスストア",
        "単一AZの一般的なEBS gp3ボリューム",
        "Amazon S3を通常のブロックデバイスとして接続",
        "Amazon EFS"
      ],
      "answer": "Amazon EFS",
      "explanation": "EFSは複数インスタンスからNFSで共有でき、Regional構成では複数AZにデータを格納する。",
      "source": "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-017",
      "subject": "高パフォーマンスのアーキテクチャ",
      "question": "同じRDSに対する読み取りクエリが多い。若干の複製遅延を許容し、書き込み元DBの読み取り負荷を軽減したい。何を使うか？",
      "choices": [
        "RDSリードレプリカ",
        "DBの自動バックアップのみ増やす",
        "Multi-AZ DBインスタンス配置の同期スタンバイを読み取りに使う",
        "VPCのサブネットを増やす"
      ],
      "answer": "RDSリードレプリカ",
      "explanation": "リードレプリカで読み取りを分散できる。通常のMulti-AZ DBインスタンス配置のスタンバイは読み取り用ではない。",
      "source": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-018",
      "subject": "高パフォーマンスのアーキテクチャ",
      "question": "頻繁に読み出される計算済みデータを低レイテンシで取得し、DBの繰り返しクエリを削減したい。適切なサービスは？",
      "choices": [
        "Amazon Glacier系ストレージクラス",
        "AWS Artifact",
        "Amazon ElastiCache",
        "AWS Snowballのみ"
      ],
      "answer": "Amazon ElastiCache",
      "explanation": "ElastiCacheはインメモリキャッシュを利用して読み取りを高速化し、データベースへの負荷を軽減できる。",
      "source": "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-019",
      "subject": "高パフォーマンスのアーキテクチャ",
      "question": "世界中の利用者が同一の静的画像を取得する。オリジンサーバーへのアクセスを抑え、利用者に近い拠点から配信したい。何を使うか？",
      "choices": [
        "Amazon CloudFront",
        "AWS Backup",
        "AWS Config",
        "AWS CloudTrail"
      ],
      "answer": "Amazon CloudFront",
      "explanation": "CloudFrontはエッジロケーションでコンテンツをキャッシュし、配信遅延とオリジン負荷を軽減できる。",
      "source": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-020",
      "subject": "高パフォーマンスのアーキテクチャ",
      "question": "急増するセッション状態をキーで読み書きし、柔軟にスループットを拡張したい。リレーショナル結合が不要な場合の適切なサービスは？",
      "choices": [
        "AWS CloudFormation",
        "Amazon S3 Glacier Deep Archive",
        "Amazon DynamoDB",
        "Amazon Redshiftで全件スキャン"
      ],
      "answer": "Amazon DynamoDB",
      "explanation": "DynamoDBはマネージドNoSQLのキーバリュー・ドキュメントDBで、高いスケーラビリティを提供する。",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-021",
      "subject": "高パフォーマンスのアーキテクチャ",
      "question": "S3内のログを、DBサーバーを構築せず、必要なときだけSQLで対話的に分析したい。適切なサービスは？",
      "choices": [
        "Amazon EBS",
        "Amazon Route 53",
        "Amazon Athena",
        "AWS WAF"
      ],
      "answer": "Amazon Athena",
      "explanation": "AthenaはS3等に保存されたデータを標準SQLで分析できるサーバーレスのクエリサービス。",
      "source": "https://docs.aws.amazon.com/athena/latest/ug/what-is.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-022",
      "subject": "高パフォーマンスのアーキテクチャ",
      "question": "常時流入するイベントを順次取り込み、複数コンシューマーでストリーム処理したい。保持されたイベントの再読み込みも必要である。何を使うか？",
      "choices": [
        "AWS Artifact",
        "AWS Secrets Manager",
        "Amazon Kinesis Data Streams",
        "Amazon EFSのみ"
      ],
      "answer": "Amazon Kinesis Data Streams",
      "explanation": "Kinesis Data Streamsはストリームイベントを保持し、複数のコンシューマーから読み取り可能。",
      "source": "https://docs.aws.amazon.com/streams/latest/dev/introduction.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-023",
      "subject": "コスト最適化",
      "question": "アクセス頻度が予測できない長期保存オブジェクトを、アクセスパターンに応じ自動でストレージ層間移動させたい。適切なクラスは？",
      "choices": [
        "S3 Glacier Deep Archive固定",
        "S3 Intelligent-Tiering",
        "S3 Standard固定",
        "S3 One Zone-IA固定"
      ],
      "answer": "S3 Intelligent-Tiering",
      "explanation": "Intelligent-Tieringはアクセスパターンに応じたストレージ層移動を自動化する。モニタリング料金や対象サイズ等の条件は別途確認が必要。",
      "source": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/intelligent-tiering-overview.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-024",
      "subject": "コスト最適化",
      "question": "途中中断に耐えられる分散バッチジョブで、余剰EC2容量を活用し費用を抑えたい。適切な購入方法は？",
      "choices": [
        "EC2 Spot Instances",
        "オンデマンド専用ホスト",
        "全台常時稼働の専有インスタンス",
        "必ずオンデマンドのみ使用"
      ],
      "answer": "EC2 Spot Instances",
      "explanation": "Spotは余剰EC2容量を割引価格で利用できるが中断される可能性がある。",
      "source": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-025",
      "subject": "コスト最適化",
      "question": "月間AWS利用料が設定した予算を超えそうな場合に、担当者へアラートを送信したい。どのサービスを使うか？",
      "choices": [
        "Amazon Route 53",
        "Amazon SQSのみ",
        "AWS Budgets",
        "AWS Lambdaだけで利用料金を手計算する"
      ],
      "answer": "AWS Budgets",
      "explanation": "AWS Budgetsでは実績・予測コストに基づく通知を設定できる。",
      "source": "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-026",
      "subject": "コスト最適化",
      "question": "同一リージョンのS3にプライベートサブネット内のEC2が頻繁にアクセスする。NAT Gateway経由のデータ処理料金を減らしたい。何を使うか？",
      "choices": [
        "各EC2へパブリックIPを付与する",
        "EC2を専有ホストに変更する",
        "リージョン外の別S3バケットへ移行する",
        "S3のゲートウェイVPCエンドポイント"
      ],
      "answer": "S3のゲートウェイVPCエンドポイント",
      "explanation": "S3ゲートウェイエンドポイントによりS3アクセスをNAT経由にせず、ゲートウェイエンドポイントの追加料金もかからない。",
      "source": "https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-027",
      "subject": "コスト最適化",
      "question": "数年先も安定したコンピューティング使用量が見込まれる。一定の時間当たり使用額を約束して、対象利用の割引を得る仕組みは？",
      "choices": [
        "AWS Shield Advanced",
        "Amazon S3 Object Lock",
        "AWS CloudTrail Lake",
        "Savings Plans"
      ],
      "answer": "Savings Plans",
      "explanation": "Savings Plansは1年または3年の使用額コミットメントに基づく割引を提供する。",
      "source": "https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html",
      "questionType": "original",
      "kind": "original"
    },
    {
      "id": "aws-saa-028",
      "subject": "コスト最適化",
      "question": "EC2の実際の使用状況を分析し、適正なインスタンスタイプ候補をAWSから提案してもらいたい。何を利用するか？",
      "choices": [
        "AWS Key Management Service",
        "AWS Compute Optimizer",
        "Amazon Rekognition",
        "AWS Secrets Manager"
      ],
      "answer": "AWS Compute Optimizer",
      "explanation": "Compute Optimizerはリソース利用状況を分析してサイズ・構成最適化を提案する。",
      "source": "https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html",
      "questionType": "original",
      "kind": "original"
    }
  ]
};
